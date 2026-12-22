/**
 * Web Crypto API Hybrid Encryption Utilities (RSA-OAEP-256 + AES-256-GCM)
 */

function arrayBufferToBase64(buffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

function base64ToArrayBuffer(base64) {
  const binary = window.atob(base64.trim());
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Generates an ephemeral 256-bit AES-GCM CryptoKey
 */
export async function generateEphemeralAesKey() {
  return await window.crypto.subtle.generateKey(
    {
      name: "AES-GCM",
      length: 256,
    },
    true,
    ["encrypt", "decrypt"]
  );
}

/**
 * Encrypts an ephemeral AES key using Backend's RSA-OAEP Public Key
 */
export async function wrapEphemeralKey(aesKey, rsaPublicKey) {
  const rawKeyBuffer = await window.crypto.subtle.exportKey("raw", aesKey);
  const encryptedKeyBuffer = await window.crypto.subtle.encrypt(
    { name: "RSA-OAEP" },
    rsaPublicKey,
    rawKeyBuffer
  );
  return arrayBufferToBase64(encryptedKeyBuffer);
}

/**
 * Encrypts a JavaScript object/payload using AES-GCM and wraps the AES key with RSA-OAEP.
 * Returns { encryptedPayloadDto, aesKey }
 */
export async function encryptHybridPayload(payloadObj, rsaPublicKey) {
  const aesKey = await generateEphemeralAesKey();
  const encryptedKeyBase64 = await wrapEphemeralKey(aesKey, rsaPublicKey);

  const plainTextJson = JSON.stringify(payloadObj || {});
  const iv = window.crypto.getRandomValues(new Uint8Array(12));

  const cipherTextBuffer = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv,
    },
    aesKey,
    new TextEncoder().encode(plainTextJson)
  );

  const dto = {
    encryptedKey: encryptedKeyBase64,
    iv: arrayBufferToBase64(iv),
    data: arrayBufferToBase64(cipherTextBuffer),
  };

  return { dto, aesKey };
}

/**
 * Decrypts an incoming EncryptedPayloadDto response using the request's ephemeral AES key.
 */
export async function decryptHybridResponse(encryptedPayloadDto, aesKey) {
  if (!encryptedPayloadDto || !encryptedPayloadDto.iv || !encryptedPayloadDto.data) {
    throw new Error("Invalid response encrypted payload format");
  }

  const ivBuffer = base64ToArrayBuffer(encryptedPayloadDto.iv);
  const cipherTextBuffer = base64ToArrayBuffer(encryptedPayloadDto.data);

  const plainTextBuffer = await window.crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: new Uint8Array(ivBuffer),
    },
    aesKey,
    cipherTextBuffer
  );

  const jsonString = new TextDecoder().decode(plainTextBuffer);
  return JSON.parse(jsonString);
}
