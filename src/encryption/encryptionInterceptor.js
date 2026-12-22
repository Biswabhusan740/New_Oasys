import { getEncryptionConfig, clearCachedCryptoConfig } from "./keyManager";
import {
  encryptHybridPayload,
  generateEphemeralAesKey,
  wrapEphemeralKey,
  decryptHybridResponse,
} from "./crypto";

/**
 * Checks if the endpoint path should be encrypted.
 * By default, encrypts all /api/v1 endpoints except the public key endpoint itself.
 */
function isEncryptedPath(url = "") {
  if (url.includes("/crypto/public-key")) {
    return false;
  }
  return (
    url.includes("/api/v1") ||
    url.startsWith("/users") ||
    url.startsWith("/menus") ||
    url.startsWith("/pages") ||
    url.startsWith("/auth") ||
    url.startsWith("/health") ||
    url.startsWith("/settings")
  );
}


/**
 * Registers Hybrid Encryption interceptors on an Axios instance.
 */
export function setupEncryptionInterceptors(axiosInstance) {
  axiosInstance.interceptors.request.use(
    async (config) => {
      const url = config.url || "";
      if (!isEncryptedPath(url)) {
        return config;
      }

      try {
        const baseURL = config.baseURL || "";
        const { enabled, rsaPublicKey } = await getEncryptionConfig(baseURL);

        if (!enabled || !rsaPublicKey) {
          return config;
        }

        const method = (config.method || "get").toLowerCase();

        if (["post", "put", "patch"].includes(method) && config.data) {
          // POST/PUT/PATCH with payload body
          const { dto, aesKey } = await encryptHybridPayload(
            config.data,
            rsaPublicKey
          );
          config.data = dto;
          config._ephemeralAesKey = aesKey;
        } else {
          // GET or requests without request body payload
          const aesKey = await generateEphemeralAesKey();
          const encryptedKeyBase64 = await wrapEphemeralKey(
            aesKey,
            rsaPublicKey
          );

          if (config.headers && typeof config.headers.set === "function") {
            config.headers.set("X-Ephemeral-Key", encryptedKeyBase64);
          } else {
            config.headers = {
              ...(config.headers || {}),
              "X-Ephemeral-Key": encryptedKeyBase64,
            };
          }
          config._ephemeralAesKey = aesKey;
        }
      } catch (error) {
        console.error("Encryption request interceptor error:", error);
        clearCachedCryptoConfig();
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosInstance.interceptors.response.use(
    async (response) => {
      const data = response.data;
      const aesKey = response.config?._ephemeralAesKey;

      if (
        data &&
        typeof data === "object" &&
        data.iv &&
        data.data &&
        aesKey
      ) {
        try {
          const decryptedObj = await decryptHybridResponse(data, aesKey);
          response.data = decryptedObj;
        } catch (error) {
          console.error("Encryption response interceptor decryption failed:", error);
          clearCachedCryptoConfig();
        }
      }

      return response;
    },
    (error) => {
      if (error.response?.data?.message?.includes("decrypt") || error.response?.data?.message?.includes("key")) {
        clearCachedCryptoConfig();
      }
      return Promise.reject(error);
    }
  );
}

