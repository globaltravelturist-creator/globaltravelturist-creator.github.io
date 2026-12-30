const names = {
  hi: "हिन्दी", ja: "日本語", ko: "한국어", "zh-Hans": "简体中文", "yue-Hant": "粵語"
};

function normalize(text) {
  // Fold width and Latin accents while preserving Hindi vowels and Japanese voicing.
  return text.normalize("NFKC").toLowerCase().normalize("NFD")
    .replace(/([a-z])\p{M}+/gu, "$1").normalize("NFC").trim();
}

export function createSearch(records) {
  const entries = records.map(story => ({
    story,
    text: normalize([story.title, story.description, story.label, ...story.aliases].join(" "))
  }));

  return (value, language = "") => {
    const terms = normalize(value).split(/\s+/u);
    return entries
      .filter(({ story, text }) => (!language || language === story.lang)
        && terms.every(term => text.includes(term)))
      .map(entry => entry.story);
  };
}

function start(records, count) {
  const query = document.getElementById("q");
  const languages = document.getElementById("languages");
  const reset = document.getElementById("reset");
  const stories = document.getElementById("stories");
  const template = document.getElementById("story");
  const search = createSearch(records);
  let language = "";

  function render() {
    const results = document.createDocumentFragment();
    for (const story of search(query.value, language)) {
      const item = template.content.firstElementChild.cloneNode(true);
      item.lang = story.lang;
      item.querySelector(".edition").textContent = names[story.lang] || story.lang;
      item.querySelector(".place").textContent = story.label;
      const link = item.querySelector("a");
      link.href = story.url;
      link.hreflang = story.lang;
      link.textContent = story.title;
      item.querySelector("p").textContent = story.description;
      results.append(item);
    }
    const n = results.childElementCount;
    stories.replaceChildren(results);
    count.textContent = n ? n + (n === 1 ? " result" : " results")
      : "No results. Try another word or language.";
    reset.hidden = !language && !query.value;
    for (const button of languages.children) {
      button.setAttribute("aria-pressed", String(button.value === language));
    }
  }

  const editions = new Set(records.map(story => story.lang));
  for (const code of ["", ...editions]) {
    const button = document.createElement("button");
    button.type = "button";
    button.value = code;
    button.lang = code || "en";
    button.textContent = code ? names[code] || code : "All languages";
    button.addEventListener("click", () => {
      language = code;
      render();
    });
    languages.append(button);
  }
  reset.addEventListener("click", () => {
    language = "";
    query.value = "";
    render();
    query.focus();
  });
  query.disabled = false;
  query.addEventListener("input", event => {
    if (!event.isComposing) render();
  });
  query.addEventListener("compositionend", render);
  render();
}

async function loadIndex() {
  const count = document.getElementById("count");
  count.textContent = "Loading stories…";
  try {
    const response = await fetch("articles.json");
    if (!response.ok) throw new Error("Index unavailable");
    const articles = await response.json();
    if (!articles.length) throw new Error("Empty index");
    start(articles, count);
  } catch (error) {
    console.error(error);
    count.textContent = "Search is unavailable. Reload the page or browse Destinations.";
  }
}

if (typeof document !== "undefined") loadIndex();
