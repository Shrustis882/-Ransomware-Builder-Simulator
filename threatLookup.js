async function lookupThreat() {
  const ip = document.getElementById("ipLookup").value;
  const result = document.getElementById("threatResult");

  if (!ip) {
    result.innerText = "⚠️ Please enter an IP address.";
    result.style.color = "orange";
    return;
  }

  result.innerText = "🔍 Checking IP reputation...";
  result.style.color = "white";

  try {
    // ✅ Call Flask backend (localhost:5000)
    const response = await fetch(`http://127.0.0.1:5000/check-ip?ip=${ip}`);
    if (!response.ok) throw new Error("Backend not reachable");

    const data = await response.json();

    // Extract the score safely
    const score = data?.data?.abuseConfidenceScore ?? null;

    if (score === null) {
      result.innerText = "⚠️ No data found for this IP.";
      result.style.color = "yellow";
      return;
    }

    result.innerText = `🚨 Threat Score: ${score}%`;
    result.style.color = score >= 70 ? "red" : score >= 30 ? "orange" : "green";

  } catch (error) {
    console.error(error);
    result.innerText = "❌ Could not connect to Flask backend.";
    result.style.color = "red";
  }
}
