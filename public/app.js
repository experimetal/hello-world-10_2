const greetings = [
  { code: "gb", text: "Hello, World", lang: "English" },
  { code: "es", text: "Hola, Mundo", lang: "Spanish" },
  { code: "fr", text: "Bonjour le Monde", lang: "French" },
  { code: "de", text: "Hallo Welt", lang: "German" },
  { code: "jp", text: "こんにちは世界", lang: "Japanese" },
  { code: "cn", text: "你好，世界", lang: "Chinese" },
  { code: "in", text: "नमस्ते दुनिया", lang: "Hindi" },
  { code: "sa", text: "مرحبا بالعالم", lang: "Arabic" },
  { code: "ru", text: "Привет, мир", lang: "Russian" },
  { code: "br", text: "Olá, Mundo", lang: "Portuguese" },
];

const grid = document.getElementById("grid");

greetings.forEach((g, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.animationDelay = `${i * 60}ms`;
  card.innerHTML = `
    <div class="flag"><img src="https://flagcdn.com/w80/${g.code}.png" srcset="https://flagcdn.com/w160/${g.code}.png 2x" width="40" height="28" alt="${g.lang} flag" loading="lazy" /></div>
    <div class="greeting">${g.text}</div>
    <div class="lang">${g.lang}</div>
  `;
  grid.appendChild(card);
});
