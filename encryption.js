let encryptionKey; // Key stored in memory for current session

// Generate AES-GCM key
async function generateKey() {
  encryptionKey = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
  console.log("New AES-GCM key generated.");
}

// Export current key to base64
async function exportKey() {
  if (!encryptionKey) { alert("No key to export. Encrypt files first."); return; }

  const rawKey = await crypto.subtle.exportKey("raw", encryptionKey);
  const keyBase64 = btoa(String.fromCharCode(...new Uint8Array(rawKey)));

  document.getElementById("keyInput").value = keyBase64;
  alert("Key exported! Save this key for decryption.");
}

// Import key from base64 input
async function importKey() {
  const keyBase64 = document.getElementById("keyInput").value.trim();
  if (!keyBase64) { alert("Enter a key to import."); return; }

  const keyBuffer = Uint8Array.from(atob(keyBase64), c => c.charCodeAt(0));
  encryptionKey = await crypto.subtle.importKey(
    "raw",
    keyBuffer,
    { name: "AES-GCM" },
    true,
    ["encrypt", "decrypt"]
  );
  alert("Key imported! You can now decrypt files.");
}

// Encrypt files
async function startEncryption() {
  const files = document.getElementById("fileInput").files;
  const bar = document.getElementById("progressBar");
  const status = document.getElementById("status");

  if (files.length === 0) { alert("Select files first!"); return; }
  if (!encryptionKey) await generateKey();

  bar.style.width = "0%";
  status.textContent = "🔐 Starting encryption...";

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const data = await file.arrayBuffer();

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, encryptionKey, data);

    // Combine IV + encrypted data
    const combined = new Uint8Array(iv.byteLength + encrypted.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(encrypted), iv.byteLength);

    // Download encrypted file
    const blob = new Blob([combined], { type: "application/octet-stream" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = file.name + ".enc";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const progress = Math.round(((i + 1) / files.length) * 100);
    bar.style.width = progress + "%";
    status.textContent = `Encrypting files... ${progress}%`;

    await new Promise(r => setTimeout(r, 300));
  }

  status.textContent = "✅ Encryption complete!";
  alert("Files encrypted and downloaded!");
}

// Decrypt files
async function startDecryption() {
  const files = document.getElementById("fileInput").files;
  const bar = document.getElementById("progressBar");
  const status = document.getElementById("status");

  if (files.length === 0) { alert("Select files first!"); return; }
  if (!encryptionKey) { alert("No key in memory. Import/export key first."); return; }

  bar.style.width = "0%";
  status.textContent = "🔓 Starting decryption...";

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const combined = new Uint8Array(await file.arrayBuffer());

    const iv = combined.slice(0, 12);
    const encryptedData = combined.slice(12);

    try {
      const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, encryptionKey, encryptedData);

      const blob = new Blob([decrypted]);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = file.name.replace(/\.enc$/i, "");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log(`✅ Decrypted: ${file.name}`);
    } catch (e) {
      console.error(`❌ Failed to decrypt ${file.name}:`, e);
      alert(`Failed to decrypt ${file.name}. Make sure you imported the correct key.`);
    }

    const progress = Math.round(((i + 1) / files.length) * 100);
    bar.style.width = progress + "%";
    status.textContent = `Decrypting files... ${progress}%`;

    await new Promise(r => setTimeout(r, 300));
  }

  status.textContent = "✅ Decryption complete!";
  alert("Files decrypted and downloaded!");
}

