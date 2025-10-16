const quotes = {
  motivation: [
    "Push yourself, because no one else is going to do it for you.",
    "Dream big, work hard, stay humble.",
    "Don’t stop until you’re proud.",
    "You don’t have to be great to start, but you have to start to be great.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Believe you can and you're halfway there."
  ],
  life: [
    "Life is short. Smile while you still have teeth.",
    "Enjoy the little things in life, for one day you’ll look back and realize they were the big things.",
    "Do not take life too seriously. You will never get out of it alive.",
    "Life is what happens when you’re busy making other plans.",
    "Happiness is not something ready-made. It comes from your own actions.",
    "Every moment is a fresh beginning."
  ],
  tech: [
    "Talk is cheap. Show me the code.",
    "Code is like humor. When you have to explain it, it’s bad.",
    "To iterate is human, to recurse divine.",
    "The computer was born to solve problems that did not exist before.",
    "Any sufficiently advanced technology is indistinguishable from magic.",
    "Debugging is like being the detective in a crime movie where you are also the murderer."
  ],
  funny: [
    "I told my computer I needed a break, and it froze.",
    "There are 10 types of people: those who understand binary, and those who don’t.",
    "I changed my password to ‘incorrect’ so when I forget it, it reminds me ‘your password is incorrect’.",
    "Why don’t scientists trust atoms? Because they make up everything!",
    "I’m reading a book on anti-gravity. It’s impossible to put down."
  ],
  love: [
    "Love is composed of a single soul inhabiting two bodies.",
    "To love and be loved is to feel the sun from both sides.",
    "The best thing to hold onto in life is each other.",
    "You are my today and all of my tomorrows.",
    "Love doesn’t make the world go round. Love is what makes the ride worthwhile."
  ],
  sad: [
    "Tears come from the heart and not from the brain.",
    "Every man has his secret sorrows which the world knows not.",
    "It hurts when you realize you aren’t as important to someone as you thought.",
    "Sometimes you’ve got to accept that some people can stay in your heart but not in your life.",
    "Sadness flies away on the wings of time.",
    "Nothing fixes a thing so intensely in memory as the wish to forget it."
  ],
  wisdom: [
    "Knowing yourself is the beginning of all wisdom.",
    "The fool doth think he is wise, but the wise man knows himself to be a fool.",
    "Turn your wounds into wisdom.",
    "The only true wisdom is in knowing you know nothing.",
    "An investment in knowledge pays the best interest.",
    "Wise men speak because they have something to say; fools because they have to say something."
  ]
};

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const generateBtn = document.getElementById("generate-btn");
const categorySelect = document.getElementById("category");
const copyBtn = document.getElementById("copy-btn");
const shareBtn = document.getElementById("share-btn");
const themeToggle = document.getElementById("theme-toggle");
const dateTimeDisplay = document.getElementById("datetime");
const saveBtn = document.getElementById("save-btn");
const showSavedBtn = document.getElementById("show-saved-btn");
const savedSection = document.getElementById("saved-section");
const savedList = document.getElementById("saved-list");
const clearSavedBtn = document.getElementById("clear-saved");

function generateQuote() {
  const category = categorySelect.value;
  const catQuotes = quotes[category] || Object.values(quotes).flat();
  const randomQuote = catQuotes[Math.floor(Math.random() * catQuotes.length)];
  quoteText.textContent = `“${randomQuote}”`;
  quoteAuthor.textContent = `— ${category.toUpperCase()} 💬`;
}

function updateDateTime() {
  const now = new Date();
  dateTimeDisplay.textContent = now.toLocaleString();
}

function copyQuote() {
  navigator.clipboard.writeText(`${quoteText.textContent} ${quoteAuthor.textContent}`);
  alert("✅ Quote copied to clipboard!");
}

function shareQuote() {
  const text = encodeURIComponent(`${quoteText.textContent} ${quoteAuthor.textContent}`);
  const choice = prompt(
    "Choose platform to share:\n1. Telegram\n2. Instagram",
    "1 or 2"
  );
  if (choice === "1") {
    const tgLink = `https://t.me/share/url?url=${text}&text=${text}&to=@will_n0t`;
    window.open(tgLink, "_blank");
  } else if (choice === "2") {
    const instaLink = `https://www.instagram.com/tame-d29/`;
    alert("Copy your quote and post on Instagram. Redirecting to your profile...");
    window.open(instaLink, "_blank");
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
}

function saveQuote() {
  const saved = JSON.parse(localStorage.getItem("savedQuotes") || "[]");
  const quote = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  if (!saved.includes(quote)) saved.push(quote);
  localStorage.setItem("savedQuotes", JSON.stringify(saved));
  alert("⭐ Quote saved!");
}

function showSavedQuotes() {
  const saved = JSON.parse(localStorage.getItem("savedQuotes") || "[]");
  savedList.innerHTML = saved.length
    ? saved.map(q => `<li>${q}</li>`).join("")
    : "<p>No saved quotes yet.</p>";
  savedSection.classList.toggle("hidden");
}

function clearSaved() {
  localStorage.removeItem("savedQuotes");
  savedList.innerHTML = "";
}

generateBtn.addEventListener("click", generateQuote);
copyBtn.addEventListener("click", copyQuote);
shareBtn.addEventListener("click", shareQuote);
themeToggle.addEventListener("click", toggleTheme);
saveBtn.addEventListener("click", saveQuote);
showSavedBtn.addEventListener("click", showSavedQuotes);
clearSavedBtn.addEventListener("click", clearSaved);

setInterval(updateDateTime, 1000);
updateDateTime();
