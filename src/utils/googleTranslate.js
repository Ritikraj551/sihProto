// src/utils/googleTranslate.js

function setGTranslateCookie(lang) {
  const cookieValue = `/en/${lang}`;
  document.cookie = `googtrans=${cookieValue}; path=/;`;
  try {
    document.cookie = `googtrans=${cookieValue}; domain=${location.hostname}; path=/;`;
    document.cookie = `googtrans=${cookieValue}; domain=.${location.hostname}; path=/;`;
  } catch (e) {}
}

function getGoogleCombo() {
  return document.querySelector(".goog-te-combo");
}

function findBestOption(combo, targetLang) {
  const t = (targetLang || "").toLowerCase();
  for (let i = 0; i < combo.options.length; i++) {
    const opt = combo.options[i];
    const val = (opt.value || "").toLowerCase();
    const text = (opt.text || "").toLowerCase();

    if (val === t || text === t) return opt;
    if (val.includes(t) || text.includes(t)) return opt;
    if (val.endsWith(`/${t}`) || val.indexOf(`/${t}`) !== -1) return opt;
  }
  return null;
}

export function translateTo(lang) {
  if (!lang) return;
  setGTranslateCookie(lang);

  const attemptSet = (combo) => {
    if (!combo) return false;
    const opt = findBestOption(combo, lang);
    if (opt) {
      combo.selectedIndex = opt.index;
      combo.dispatchEvent(new Event("change"));
      return true;
    }
    try {
      combo.value = lang;
      combo.dispatchEvent(new Event("change"));
      return true;
    } catch (e) {
      return false;
    }
  };

  let combo = getGoogleCombo();
  if (attemptSet(combo)) return;

  let tries = 0;
  const iv = setInterval(() => {
    combo = getGoogleCombo();
    if (attemptSet(combo)) clearInterval(iv);
    else if (++tries > 40) clearInterval(iv);
  }, 500);

  localStorage.setItem("rakshak_lang", lang);
}

export function initTranslatePersistence() {
  const pref = localStorage.getItem("rakshak_lang");
  if (pref) translateTo(pref);
}
