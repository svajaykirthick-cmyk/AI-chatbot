const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const quickButtons = document.querySelectorAll(".quick-btn");

const starterMessages = [
  {
    role: "bot",
    text: "Hello! I am BankBot.\nI can help with account balance, recent transactions, loans, credit cards, branch timings, and customer support."
  },
  {
    role: "bot",
    text: "Try asking:\n- What is my account balance?\n- Show recent transactions\n- How can I apply for a loan?\n- I want to block my debit card"
  }
];

const knowledgeBase = [
  {
    keywords: ["balance", "account balance", "money in my account", "available balance"],
    response: "Your available balance is Rs. 25,460.75.\nThis is a demo response with sample data for project purposes."
  },
  {
    keywords: ["transaction", "transactions", "recent transactions", "statement", "mini statement"],
    response: "Here are your last 3 sample transactions:\n1. Grocery Store: Rs. 1,240 debit\n2. Salary Credit: Rs. 32,000 credit\n3. Electricity Bill: Rs. 2,150 debit"
  },
  {
    keywords: ["loan", "loan options", "personal loan", "home loan", "education loan"],
    response: "We offer sample loan services such as personal loans, home loans, and education loans.\nFor a demo flow, you can compare interest rates, check eligibility, and submit an application request."
  },
  {
    keywords: ["credit card", "debit card", "block my card", "lost card", "card stolen"],
    response: "If your card is lost or stolen, block it immediately through the mobile banking app or customer care.\nFor this demo, your request has been marked as: Card block assistance initiated."
  },
  {
    keywords: ["branch", "branch timings", "bank branch", "nearest branch"],
    response: "Sample branch timings are Monday to Friday, 10:00 AM to 4:00 PM, and Saturday, 10:00 AM to 1:00 PM.\nYou can also use the branch locator feature in a full banking system."
  },
  {
    keywords: ["customer care", "support", "help", "contact", "phone number"],
    response: "Customer support is available through helpline, email, and branch visit.\nFor demo purposes, contact: 1800-123-4567 or support@bankbotdemo.com."
  },
  {
    keywords: ["open account", "new account", "savings account", "current account"],
    response: "You can open a savings or current account by submitting ID proof, address proof, and passport-size photos.\nIn a real system, this would connect to an online application form."
  },
  {
    keywords: ["bye", "thank you", "thanks", "exit"],
    response: "You are welcome. If you need more banking help, just type your question."
  }
];

function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(input) {
  const normalizedInput = input.toLowerCase().trim();

  for (const entry of knowledgeBase) {
    const matched = entry.keywords.some((keyword) => normalizedInput.includes(keyword));
    if (matched) {
      return entry.response;
    }
  }

  return "I can help with banking topics like account balance, transactions, loans, card services, account opening, and branch support.\nPlease try asking a banking-related question.";
}

function handleUserMessage(text) {
  addMessage("user", text);

  window.setTimeout(() => {
    addMessage("bot", getBotReply(text));
  }, 350);
}

starterMessages.forEach((message) => addMessage(message.role, message.text));

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = userInput.value.trim();
  if (!text) {
    return;
  }

  handleUserMessage(text);
  userInput.value = "";
  userInput.focus();
});

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = button.dataset.prompt;
    handleUserMessage(prompt);
  });
});
