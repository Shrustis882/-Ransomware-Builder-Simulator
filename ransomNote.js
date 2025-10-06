
function generateNote() {
  const name = document.getElementById("victimName").value;
  const amount = document.getElementById("amount").value;
  const deadline = document.getElementById("deadline").value;
  const note = `📢 Your files have been encrypted!\n\n👤 Victim: ${name}\n💰 Amount: $${amount}\n⏰ Deadline: ${deadline}\n\n🔒 Pay or lose your data forever.`;

  document.getElementById("noteDisplay").innerText = note;
}
