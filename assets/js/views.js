// Writes the view counts on post cards in words: "1 view", "122 views".
// firebase.js fills in the bare number, and again whenever it changes.
(() => {
  // Each language's wording comes from i18n, as examples for 1, 2, and 5.
  const { single, few, many } = document.currentScript.dataset;
  const lang = document.documentElement.lang;
  const rules = new Intl.PluralRules(lang);
  const wording = { one: single, few, many, other: many };

  document.querySelectorAll(".post-views").forEach((views) => {
    const source = views.querySelector("[id^='views_']");
    const text = views.querySelector(".post-views-text");
    const write = () => {
      const digits = source.textContent.replace(/\D/g, "");
      if (!digits) return;
      const count = Number(digits);
      const number = document.createElement("b");
      number.textContent = count.toLocaleString(lang);
      text.replaceChildren(number, wording[rules.select(count)].replace(/^\d+/, ""));
    };
    new MutationObserver(write).observe(source, { childList: true });
    write();
  });
})();
