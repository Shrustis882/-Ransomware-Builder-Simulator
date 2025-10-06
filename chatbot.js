/*async function chatResponse() {
  const inputField = document.getElementById("chatInput");
  const output = document.getElementById("chatOutput");
  const userInput = inputField.value.trim();

  if (!userInput) {
    output.innerHTML += `<div><strong>Bot:</strong> Please type a question!</div>`;
    return;
  }

  // Show user message
  output.innerHTML += `<div><strong>You:</strong> ${userInput}</div>`;

  try {
    // Send to backend Flask API
    const response = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userInput })
    });

    const data = await response.json();

    // Show chatbot response
    output.innerHTML += `<div><strong>CyberBot:</strong> ${data.reply}</div>`;
  } catch (error) {
    console.error("Error:", error);
    output.innerHTML += `<div><strong>CyberBot:</strong> ⚠️ Can't reach AI right now.</div>`;
  }

  inputField.value = ""; // clear input
  output.scrollTop = output.scrollHeight; // auto-scroll
}*/

function chatResponse() {
  const inputField = document.getElementById("chatInput");
  const userInput = inputField.value.trim().toLowerCase();
  const outputDiv = document.getElementById("chatOutput");

  if (userInput === "") {
    outputDiv.innerHTML += `<p><strong>CyberBot:</strong> ⚠️ Please type a question first.</p>`;
    return;
  }

  let response = "";

  // --- Ransomware-related ---
  if (userInput.includes("ransomware")) {
    response = "🧠 Ransomware is malicious software that encrypts your files and demands payment to restore access.";
  } 
  else if (userInput.includes("protect") || userInput.includes("prevention")) {
    response = "🛡️ Use antivirus software, avoid unknown links, back up data regularly, and keep your OS updated.";
  } 
  else if (userInput.includes("types") || userInput.includes("examples")) {
    response = "📂 Common ransomware examples include WannaCry, Ryuk, Locky, and Maze.";
  } 
  else if (userInput.includes("encrypt") || userInput.includes("encryption")) {
    response = "🔐 Ransomware uses strong encryption (AES or RSA) to lock your files.";
  } 

  // --- General knowledge ---
  else if (userInput.includes("hello") || userInput.includes("hi")) {
    response = "👋 Hello! How can I assist you today?";
  } 
  else if (userInput.includes("who are you") || userInput.includes("what is your name")) {
    response = "🤖 I’m CyberBot — your friendly cybersecurity assistant!";
  } 
  else if (userInput.includes("cybersecurity")) {
    response = "🧑‍💻 Cybersecurity is about protecting systems, networks, and data from digital attacks.";
  } 
  else if (userInput.includes("virus")) {
    response = "☠️ A computer virus is malicious code that spreads between files or programs.";
  } 
  else if (userInput.includes("phishing")) {
    response = "🎣 Phishing is a scam where attackers trick you into revealing sensitive info via fake emails or sites.";
  } 
  else if (userInput.includes("malware")) {
    response = "💀 Malware is software designed to harm or exploit your device — includes viruses, worms, trojans, ransomware, etc.";
  } 
  else if (userInput.includes("firewall")) {
    response = "🔥 A firewall monitors and controls incoming and outgoing network traffic based on security rules.";
  } 
  else if (userInput.includes("backup")) {
    response = "💾 Always back up your important files — preferably on an external or cloud-based system.";
  } 
  else if (userInput.includes("thank")) {
    response = "😊 You’re welcome! Stay safe online!";
  } 
  else if (userInput.includes("help")) {
    response = "🆘 You can ask me about ransomware, malware, phishing, or general cybersecurity tips.";
  } 
  else if (userInput.includes("os") || userInput.includes("windows") || userInput.includes("linux")) {
    response = "💻 Operating systems manage your computer’s hardware and software resources.";
  } 
  else if (userInput.includes("hacker") || userInput.includes("attack")) {
    response = "⚔️ Hackers use techniques like phishing, malware, and brute force attacks to exploit systems.";
  } 
  else {
    response = "🤖 Sorry, I don’t know that yet. Try asking about cybersecurity, ransomware, or malware!";
  }

  // Display chat
  outputDiv.innerHTML += `
    <p><strong>You:</strong> ${userInput}</p>
    <p><strong>CyberBot:</strong> ${response}</p>
  `;

  // Auto-scroll and clear
  outputDiv.scrollTop = outputDiv.scrollHeight;
  inputField.value = "";
}








