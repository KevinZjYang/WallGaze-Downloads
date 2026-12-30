// Share the language preference with the original download hub.
(() => {
  const key = "wallgaze-dl-lang";
  const toggle = document.getElementById("langToggle");
  const labels = document.querySelectorAll("[data-en]");
  const links = document.querySelectorAll('a[href^="index.html"],a[href^="download.html"]');
  const query = new URLSearchParams(location.search);
  let lang = "zh";
  try {
    if (localStorage.getItem(key) === "en") lang = "en";
  } catch {}
  if (query.has("en")) lang = "en";
  if (query.has("zh")) lang = "zh";
  const title = document.title;
  function render() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title =
      lang === "zh" ? title : document.querySelector(".platforms") ? "WallGaze Downloads" : "WallGaze";
    labels.forEach((el) => {
      if (!el.hasAttribute("data-zh")) el.dataset.zh = el.textContent;
      el.textContent = el.dataset[lang];
    });
    links.forEach((a) => {
      const url = new URL(a.href);
      url.search = lang === "en" ? "en" : "";
      a.href = url.href;
    });
  }
  toggle.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    try {
      localStorage.setItem(key, lang);
    } catch {}
    render();
  });
  render();
})();
