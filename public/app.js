const greetings = [
  { flag: "🇬🇧", text: "Hello, World", lang: "English" },
  { flag: "🇪🇸", text: "Hola, Mundo", lang: "Spanish" },
  { flag: "🇫🇷", text: "Bonjour le Monde", lang: "French" },
  { flag: "🇩🇪", text: "Hallo Welt", lang: "German" },
  { flag: "🇯🇵", text: "こんにちは世界", lang: "Japanese" },
  { flag: "🇨🇳", text: "你好，世界", lang: "Chinese" },
  { flag: "🇮🇳", text: "नमस्ते दुनिया", lang: "Hindi" },
  { flag: "🇸🇦", text: "مرحبا بالعالم", lang: "Arabic" },
  { flag: "🇷🇺", text: "Привет, мир", lang: "Russian" },
  { flag: "🇧🇷", text: "Olá, Mundo", lang: "Portuguese" },
];

const grid = document.getElementById("grid");

greetings.forEach((g, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.animationDelay = `${i * 60}ms`;
  card.innerHTML = `
    <div class="flag">${g.flag}</div>
    <div class="greeting">${g.text}</div>
    <div class="lang">${g.lang}</div>
  `;
  grid.appendChild(card);
});
