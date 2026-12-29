
const chat = document.getElementById("chat");
const input = document.getElementById("prompt");
const sendButton = document.getElementById("send");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  chat.appendChild(message);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
  const text = input.value.trim();

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  addMessage(
    "TAYNEX AI-এর AI Backend এখনো সংযুক্ত করা হয়নি। Backend যুক্ত হলে আমি উত্তর দিতে পারব।",
    "ai"
  );
}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
