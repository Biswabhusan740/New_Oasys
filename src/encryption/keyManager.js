import axios from "axios";

let cachedCryptoConfigPromise = null;

/**
 * Converts a PEM string (X.509 Public Key) to ArrayBuffer
 */
function pemToArrayBuffer(pem) {
  const b64 = pem
    .replace(/-----BEGIN PUBLIC KEY-----/, "")
    .replace(/-----END PUBLIC KEY-----/, "")
    .replace(/\s+/g, "");
  const binaryDer = window.atob(b64);
  const binaryLen = binaryDer.length;
  const bytes = new Uint8Array(binaryLen);
  for (let i = 0; i < binaryLen; i++) {
    bytes[i] = binaryDer.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Fetches and caches backend encryption configuration and RSA Public Key.
 * Checks server feature flag 'enabled' status.
 */
export async function getEncryptionConfig(baseURL = "") {
  if (cachedCryptoConfigPromise) {
    return cachedCryptoConfigPromise;
  }

  cachedCryptoConfigPromise = (async () => {
    // Check optional static env override
    const envFlag = import.meta.env.APP_SECURITY_ENCRYPTION_ENABLED ?? import.meta.env.VITE_ENABLE_HYBRID_ENCRYPTION;
    if (envFlag !== undefined && (envFlag === "false" || envFlag === false)) {
      return { enabled: false, rsaPublicKey: null };
    }

    try {
      const effectiveBaseUrl = (
        baseURL ||
        import.meta.env.VITE_LOCAL_BASE_URL ||
        "http://localhost:8080"
      ).replace(/\/$/, "");

      const url = `${effectiveBaseUrl}/api/v1/crypto/public-key`;
      const response = await axios.get(url, { timeout: 3000 });
      const { enabled, publicKey: pem } = response.data || {};

      // If server explicitly disabled encryption or omitted key
      if (enabled === false || !pem) {
        return { enabled: false, rsaPublicKey: null };
      }

      const keyBuffer = pemToArrayBuffer(pem);

      const cryptoKey = await window.crypto.subtle.importKey(
        "spki",
        keyBuffer,
        {
          name: "RSA-OAEP",
          hash: "SHA-256",
        },
        true,
        ["encrypt"]
      );

      return { enabled: true, rsaPublicKey: cryptoKey };
    } catch (error) {
      console.warn("Public key endpoint unreachable or timed out, continuing unencrypted:", error?.message);
      return { enabled: false, rsaPublicKey: null };
    }
  })();

  return cachedCryptoConfigPromise;
}

/**
 * Clears the cached crypto config so the next API request re-fetches the latest key from the backend.
 */
export function clearCachedCryptoConfig() {
  cachedCryptoConfigPromise = null;
}

/**
 * Helper returning the imported RSA Public Key object if encryption is enabled.
 */
export async function getRsaPublicKey(baseURL = "") {
  const config = await getEncryptionConfig(baseURL);
  return config.rsaPublicKey;
}



