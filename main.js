/*
 * Gemeenschappelijke opbouw van alle pagina's:
 * kop (logo, taalkeuze, zoekbalk, menubalk), voettekst (contactgegevens),
 * themapagina's, onderwerppagina's en zoekresultaten.
 */
(function () {
  "use strict";

  /* ---------- Hulpfuncties ---------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page || "";

  const findThema = (id) => SITE.themas.find((t) => t.id === id);
  const themaUrl = (t) => "thema.html?t=" + encodeURIComponent(t.id);
  const onderwerpUrl = (t, o) => "onderwerp.html?t=" + encodeURIComponent(t.id) + "&o=" + encodeURIComponent(o.id);

  const ICONS = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.6"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 14.3A5 5 0 0 1 21 19"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  const icon = (name, cls) =>
    '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    (ICONS[name] || ICONS.info) + "</svg>";

  /* ---------- Talen (alle talen die Google Translate ondersteunt) ---------- */
  const TALEN = [
    ["nl", "Nederlands"], ["fr", "Français"], ["de", "Deutsch"], ["en", "English"],
    ["af", "Afrikaans"], ["sq", "Shqip"], ["am", "አማርኛ"], ["ar", "العربية"], ["hy", "Հայերեն"],
    ["az", "Azərbaycan"], ["eu", "Euskara"], ["be", "Беларуская"], ["bn", "বাংলা"], ["bs", "Bosanski"],
    ["bg", "Български"], ["my", "မြန်မာ"], ["ca", "Català"], ["ceb", "Cebuano"], ["ny", "Chichewa"],
    ["zh-CN", "中文 (简体)"], ["zh-TW", "中文 (繁體)"], ["co", "Corsu"], ["hr", "Hrvatski"], ["cs", "Čeština"],
    ["da", "Dansk"], ["dv", "ދިވެހި"], ["eo", "Esperanto"], ["et", "Eesti"], ["ee", "Eʋegbe"],
    ["tl", "Filipino"], ["fi", "Suomi"], ["fy", "Frysk"], ["gl", "Galego"], ["ka", "ქართული"],
    ["el", "Ελληνικά"], ["gu", "ગુજરાતી"], ["ht", "Kreyòl ayisyen"], ["ha", "Hausa"], ["haw", "ʻŌlelo Hawaiʻi"],
    ["iw", "עברית"], ["hi", "हिन्दी"], ["hmn", "Hmong"], ["hu", "Magyar"], ["is", "Íslenska"],
    ["ig", "Igbo"], ["id", "Bahasa Indonesia"], ["ga", "Gaeilge"], ["it", "Italiano"], ["ja", "日本語"],
    ["jw", "Basa Jawa"], ["kn", "ಕನ್ನಡ"], ["kk", "Қазақ"], ["km", "ខ្មែរ"], ["rw", "Kinyarwanda"],
    ["ko", "한국어"], ["ku", "Kurdî (Kurmancî)"], ["ckb", "کوردی (سۆرانی)"], ["ky", "Кыргызча"], ["lo", "ລາວ"],
    ["la", "Latina"], ["lv", "Latviešu"], ["ln", "Lingála"], ["lt", "Lietuvių"], ["lb", "Lëtzebuergesch"],
    ["mk", "Македонски"], ["mg", "Malagasy"], ["ms", "Bahasa Melayu"], ["ml", "മലയാളം"], ["mt", "Malti"],
    ["mi", "Māori"], ["mr", "मराठी"], ["mn", "Монгол"], ["ne", "नेपाली"], ["no", "Norsk"],
    ["or", "ଓଡ଼ିଆ"], ["om", "Afaan Oromoo"], ["ps", "پښتو"], ["fa", "فارسی"], ["pl", "Polski"],
    ["pt", "Português"], ["pa", "ਪੰਜਾਬੀ"], ["ro", "Română"], ["ru", "Русский"], ["sm", "Gagana Samoa"],
    ["gd", "Gàidhlig"], ["sr", "Српски"], ["st", "Sesotho"], ["sn", "Shona"], ["sd", "سنڌي"],
    ["si", "සිංහල"], ["sk", "Slovenčina"], ["sl", "Slovenščina"], ["so", "Soomaali"], ["es", "Español"],
    ["su", "Basa Sunda"], ["sw", "Kiswahili"], ["sv", "Svenska"], ["tg", "Тоҷикӣ"], ["ta", "தமிழ்"],
    ["tt", "Татар"], ["te", "తెలుగు"], ["th", "ไทย"], ["ti", "ትግርኛ"], ["tr", "Türkçe"],
    ["tk", "Türkmen"], ["uk", "Українська"], ["ur", "اردو"], ["ug", "ئۇيغۇرچە"], ["uz", "Oʻzbek"],
    ["vi", "Tiếng Việt"], ["cy", "Cymraeg"], ["xh", "isiXhosa"], ["yi", "ייִדיש"], ["yo", "Yorùbá"],
    ["zu", "isiZulu"]
  ];
  const NL_NAMEN = {"nl":"Nederlands","fr":"Frans","de":"Duits","en":"Engels","af":"Afrikaans","sq":"Albanees","am":"Amhaars","ar":"Arabisch","hy":"Armeens","az":"Azerbeidzjaans","eu":"Baskisch","be":"Wit-Russisch","bn":"Bengaals","bs":"Bosnisch","bg":"Bulgaars","my":"Birmaans","ca":"Catalaans","ceb":"Cebuano","ny":"Chichewa","zh-CN":"Chinees (vereenvoudigd)","zh-TW":"Chinees (traditioneel)","co":"Corsicaans","hr":"Kroatisch","cs":"Tsjechisch","da":"Deens","dv":"Divehi","eo":"Esperanto","et":"Estisch","ee":"Ewe","tl":"Filipijns","fi":"Fins","fy":"Fries","gl":"Galicisch","ka":"Georgisch","el":"Grieks","gu":"Gujarati","ht":"Haïtiaans Creools","ha":"Hausa","haw":"Hawaïaans","iw":"Hebreeuws","hi":"Hindi","hmn":"Hmong","hu":"Hongaars","is":"IJslands","ig":"Igbo","id":"Indonesisch","ga":"Iers","it":"Italiaans","ja":"Japans","jw":"Javaans","kn":"Kannada","kk":"Kazachs","km":"Khmer","rw":"Kinyarwanda","ko":"Koreaans","ku":"Koerdisch (Kurmanji)","ckb":"Koerdisch (Sorani)","ky":"Kirgizisch","lo":"Laotiaans","la":"Latijn","lv":"Lets","ln":"Lingala","lt":"Litouws","lb":"Luxemburgs","mk":"Macedonisch","mg":"Malagassisch","ms":"Maleis","ml":"Malayalam","mt":"Maltees","mi":"Maori","mr":"Marathi","mn":"Mongools","ne":"Nepalees","no":"Noors","or":"Odia","om":"Oromo","ps":"Pasjtoe","fa":"Perzisch","pl":"Pools","pt":"Portugees","pa":"Punjabi","ro":"Roemeens","ru":"Russisch","sm":"Samoaans","gd":"Schots-Gaelisch","sr":"Servisch","st":"Sesotho","sn":"Shona","sd":"Sindhi","si":"Singalees","sk":"Slowaaks","sl":"Sloveens","so":"Somalisch","es":"Spaans","su":"Soendanees","sw":"Swahili","sv":"Zweeds","tg":"Tadzjieks","ta":"Tamil","tt":"Tataars","te":"Telugu","th":"Thais","ti":"Tigrinya","tr":"Turks","tk":"Turkmeens","uk":"Oekraïens","ur":"Urdu","ug":"Oeigoers","uz":"Oezbeeks","vi":"Vietnamees","cy":"Welsh","xh":"Xhosa","yi":"Jiddisch","yo":"Yoruba","zu":"Zoeloe"};
  /* Alfabetisch op de Nederlandse naam. De eigen naam van de taal staat tussen haakjes. */
  const TALEN_SORTED = TALEN.map(([c, eigen]) => {
    const nl = NL_NAMEN[c] || eigen;
    return { code: c, nl, label: nl === eigen ? nl : nl + " (" + eigen + ")" };
  }).sort((a, b) => a.nl.localeCompare(b.nl, "nl", { sensitivity: "base" }));
  const TAAL_KEY = "ooc-taal";
  const getTaal = () => { try { return localStorage.getItem(TAAL_KEY) || "nl"; } catch (e) { return "nl"; } };
  const setTaal = (code) => { try { localStorage.setItem(TAAL_KEY, code); } catch (e) {} };

  function setGoogleCookie(code) {
    const value = code === "nl" ? "" : "/nl/" + code;
    const expires = code === "nl" ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
    document.cookie = "googtrans=" + value + expires + "; path=/";
    if (location.hostname) {
      document.cookie = "googtrans=" + value + expires + "; path=/; domain=" + location.hostname;
      document.cookie = "googtrans=" + value + expires + "; path=/; domain=." + location.hostname;
    }
  }

  function applyGoogleLanguage(code, tries) {
    const combo = $(".goog-te-combo");
    if (!combo || !combo.options.length) {
      if ((tries || 0) < 40) setTimeout(() => applyGoogleLanguage(code, (tries || 0) + 1), 250);
      return;
    }
    combo.value = code === "nl" ? "nl" : code;
    combo.dispatchEvent(new Event("change"));
  }

  function chooseLanguage(code) {
    setTaal(code);
    setGoogleCookie(code);
    if (code === "nl") { location.reload(); return; }
    applyGoogleLanguage(code);
  }

  window.googleTranslateElementInit = function () {
    /* global google */
    new google.translate.TranslateElement(
      { pageLanguage: "nl", autoDisplay: false },
      "google_translate_element"
    );
    const taal = getTaal();
    if (taal !== "nl") applyGoogleLanguage(taal);
  };

  function loadGoogleTranslate() {
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.body.appendChild(s);
  }

  /* ---------- Kop ---------- */
  function renderHeader() {
    const el = $("#site-header");
    if (!el) return;
    const huidigThema = params.get("t");
    const navItems = [{ label: "Home", url: "index.html", active: page === "home" }]
      .concat(SITE.themas.map((t) => ({ label: t.titel, url: themaUrl(t), active: (page === "thema" || page === "onderwerp") && huidigThema === t.id })))
;

    const taal = getTaal();
    const opties = TALEN_SORTED.map((t) => '<option value="' + t.code + '"' + (t.code === taal ? " selected" : "") + ">" + esc(t.label) + "</option>").join("");

    el.innerHTML =
      '<a class="skip-link" href="#main">Naar de inhoud</a>' +
      '<div class="topbar"><div class="container topbar-inner">' +
        '<span class="topbar-text">Federaal agentschap voor de opvang van asielzoekers</span>' +
        '<label class="lang-select">' + icon("globe") +
          '<span class="sr-only">Kies een taal</span>' +
          '<select id="lang-select" class="notranslate" aria-label="Kies een taal">' + opties + "</select>" +
        "</label>" +
        '<div id="google_translate_element" hidden></div>' +
      "</div></div>" +
      '<div class="header-main"><div class="container header-inner">' +
        '<a class="logo" href="index.html" aria-label="Fedasil OOC Steenokkerzeel – naar de homepagina">' +
          '<img src="img/logo-fedasil.svg" alt="Fedasil" width="150" height="48">' +
          '<span class="logo-sub">OOC Steenokkerzeel</span>' +
        "</a>" +
        '<form class="search" action="zoeken.html" method="get" role="search">' +
          '<label for="search-input" class="sr-only">Zoeken op de website</label>' +
          '<input id="search-input" type="search" name="q" placeholder="Zoeken op de website…" value="' + esc(page === "zoeken" ? params.get("q") || "" : "") + '" autocomplete="off">' +
          '<button type="submit" aria-label="Zoeken">' + icon("search") + "</button>" +
        "</form>" +
        '<button class="menu-toggle" aria-expanded="false" aria-controls="main-nav">' + icon("menu") + "<span>Menu</span></button>" +
      "</div></div>" +
      '<nav id="main-nav" class="main-nav" aria-label="Hoofdmenu"><div class="container"><ul>' +
        navItems.map((i) => '<li><a href="' + i.url + '"' + (i.active ? ' class="active" aria-current="page"' : "") + ">" + esc(i.label) + "</a></li>").join("") +
      "</ul></div></nav>";

    $("#lang-select").addEventListener("change", (e) => chooseLanguage(e.target.value));
    const toggle = $(".menu-toggle");
    toggle.addEventListener("click", () => {
      const open = $("#main-nav").classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Voettekst met contactgegevens ---------- */
  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    const c = SITE.contact;
    el.innerHTML =
      '<div class="footer-main"><div class="container footer-grid">' +
        '<div><img class="footer-logo" src="img/logo-fedasil.svg" alt="Fedasil" width="130" height="42">' +
          "<p>" + esc(SITE.ondertitel) + "</p></div>" +
        '<div><h2>Praktische informatie</h2><ul class="contact-list">' +
          "<li>" + icon("pin") + "<span>" + esc(c.adres) + ", " + esc(c.postcode) + "</span></li>" +
          "<li>" + icon("phone") + '<a href="tel:' + esc(c.telefoon.replace(/[^\\d+]/g, "")) + '">' + esc(c.telefoon) + "</a></li>" +
          "<li>" + icon("mail") + '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>" +
        "</ul></div>" +
        '<div><h2>Thema\'s</h2><ul class="footer-links">' +
          SITE.themas.map((t) => '<li><a href="' + themaUrl(t) + '">' + esc(t.titel) + "</a></li>").join("") +
        "</ul></div>" +
      "</div></div>" +
      '<div class="footer-bottom"><div class="container">© ' + new Date().getFullYear() + " " + esc(SITE.naam) + "</div></div>";
  }

  /* ---------- Kaarten ---------- */
  const card = (url, titel, tekst, iconName, nummer) =>
    '<a class="card" href="' + url + '">' +
      (iconName ? '<span class="card-icon">' + (/\.(svg|png|jpe?g|webp)$/i.test(iconName) ? '<img src="' + esc(iconName) + '" alt="">' : icon(iconName)) + "</span>" : "") +
      (nummer ? '<span class="card-num">' + esc(nummer) + "</span>" : "") +
      "<h3>" + esc(titel) + "</h3>" +
      "<p>" + esc(tekst) + "</p>" +
      '<span class="card-more">Lees meer ' + icon("arrow") + "</span>" +
    "</a>";

  const breadcrumb = (items) =>
    '<nav class="breadcrumb" aria-label="Kruimelpad"><ol>' +
      items.map((i, n) => "<li>" + (i.url && n < items.length - 1 ? '<a href="' + i.url + '">' + esc(i.label) + "</a>" : '<span aria-current="page">' + esc(i.label) + "</span>") + "</li>").join("") +
    "</ol></nav>";

  const notFound = (msg) =>
    '<section class="page-head"><div class="container"><h1>Pagina niet gevonden</h1><p>' + esc(msg) +
    '</p></div></section><div class="container section"><a class="btn" href="index.html">Terug naar de homepagina</a></div>';

  /* ---------- Homepagina ---------- */
  function renderHome() {
    const el = $("#themas-home");
    if (!el) return;
    el.innerHTML = SITE.themas.map((t) => card(themaUrl(t), t.titel, t.samenvatting, t.icoon)).join("");
    if (SITE.themas.length === 4) el.classList.add("card-grid--home");
  }

  /* ---------- Themapagina ---------- */
  function renderThema() {
    const el = $("#thema-content");
    if (!el) return;
    const t = findThema(params.get("t"));
    if (!t) { el.innerHTML = notFound("Dit thema bestaat niet."); return; }
    document.title = t.titel + " | " + SITE.naam;

    let body = "";
    if (t.algemeen) {
      body += '<section class="section"><div class="container">' +
        '<h2 class="section-title">' + esc(t.algemeen.titel) + "</h2>" +
        '<p class="section-intro">' + esc(t.algemeen.inleiding) + "</p>" +
        '<article class="prose">' + t.algemeen.inhoud + "</article>" +
      "</div></section>";
    }
    if (t.rechtenplichten) {
      const rp = t.rechtenplichten;
      const lijst = (items) => "<ul>" + items.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
      body += '<section class="section"><div class="container">' +
        '<h2 class="section-title">' + esc(rp.titel) + "</h2>" +
        '<p class="section-intro">' + esc(rp.inleiding) + "</p>" +
        '<div class="rp-grid">' +
          '<div class="rp-card rp-card--rechten"><h3>' + esc(rp.rechtenTitel) + '</h3><p class="rp-sub">' + esc(rp.rechtenOndertitel) + "</p>" + lijst(rp.rechten) + "</div>" +
          '<div class="rp-card rp-card--plichten"><h3>' + esc(rp.plichtenTitel) + '</h3><p class="rp-sub">' + esc(rp.plichtenOndertitel) + "</p>" + lijst(rp.plichten) + "</div>" +
        "</div>" +
      "</div></section>";
    }
    if (t.onderwerpen.length) {
      body += '<section class="section' + (t.algemeen ? " bg-grey" : "") + '"><div class="container">' +
        '<h2 class="section-title">Onderwerpen binnen het ' + esc(t.titel.charAt(0).toLowerCase() + t.titel.slice(1)) + "</h2>" +
        '<div class="card-grid card-grid--sub">' +
          t.onderwerpen.map((o, i) => card(onderwerpUrl(t, o), o.titel, o.samenvatting, o.icoon || null, String(i + 1).padStart(2, "0"))).join("") +
        "</div>" +
      "</div></section>";
    }
    if (t.faq) {
      body += '<section class="section"><div class="container">' +
        '<h2 class="section-title">' + esc(t.faqTitel || "Veel gestelde vragen") + "</h2>" +
        '<div class="faq">' +
          t.faq.map((f) =>
            '<details class="faq-item"><summary>' + esc(f.vraag) + "</summary>" +
            '<div class="faq-answer">' + (f.antwoord ? "<p>" + esc(f.antwoord) + "</p>" : "<p>Het antwoord op deze vraag komt later.</p>") + "</div></details>"
          ).join("") +
        "</div>" +
      "</div></section>";
    }
    if (t.inhoud) {
      body += '<section class="section"><div class="container"><article class="prose">' + t.inhoud + "</article></div></section>";
    }

    el.innerHTML =
      '<section class="page-head"><div class="container">' +
        breadcrumb([{ label: "Home", url: "index.html" }, { label: t.titel }]) +
        "<h1>" + esc(t.titel) + "</h1>" + (t.intro ? '<p class="lead">' + esc(t.intro) + "</p>" : "") +
      "</div></section>" + body;
  }

  /* ---------- Onderwerppagina (uitleg) ---------- */
  const PLACEHOLDER =
    "<p>Hier komt de uitleg over dit onderwerp.</p>" +
    "<h2>Tussentitel</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>" +
    "<ul><li>Opsommingspunt 1</li><li>Opsommingspunt 2</li><li>Opsommingspunt 3</li></ul>" +
    "<h2>Meer informatie</h2><p>Heb je vragen over dit onderwerp? Vraag het aan een begeleider.</p>";

  function renderOnderwerp() {
    const el = $("#onderwerp-content");
    if (!el) return;
    const t = findThema(params.get("t"));
    const o = t && t.onderwerpen.find((x) => x.id === params.get("o"));
    if (!o) { el.innerHTML = notFound("Dit onderwerp bestaat niet."); return; }
    document.title = o.titel + " | " + SITE.naam;
    el.innerHTML =
      '<section class="page-head"><div class="container">' +
        breadcrumb([{ label: "Home", url: "index.html" }, { label: t.titel, url: themaUrl(t) }, { label: o.titel }]) +
        "<h1>" + esc(o.titel) + "</h1><p class=\"lead\">" + esc(o.samenvatting) + "</p>" +
      "</div></section>" +
      '<div class="container section layout-sidebar">' +
        '<article class="prose">' + (o.inhoud || PLACEHOLDER) + "</article>" +
        '<aside class="sidebar"><h2>' + esc(t.titel) + "</h2><ul>" +
          t.onderwerpen.map((x) => '<li><a href="' + onderwerpUrl(t, x) + '"' + (x.id === o.id ? ' class="active" aria-current="page"' : "") + ">" + esc(x.titel) + "</a></li>").join("") +
        '</ul><a class="back-link" href="' + themaUrl(t) + '">← Terug naar ' + esc(t.titel) + "</a></aside>" +
      "</div>";
  }

  /* ---------- Zoeken ---------- */
  const stripHtml = (h) => String(h || "").replace(/<[^>]*>/g, " ");
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function searchIndex() {
    const items = SITE.paginas.map((p) => ({ titel: p.titel, url: p.url, tekst: p.tekst, type: "Pagina" }));
    SITE.themas.forEach((t) => {
      items.push({ titel: t.titel, url: themaUrl(t), tekst: t.samenvatting + " " + t.intro + " " + stripHtml(t.inhoud) + " " + (t.algemeen ? stripHtml(t.algemeen.inhoud) : "") + " " + (t.faq ? t.faq.map((f) => f.vraag + " " + f.antwoord).join(" ") : ""), type: "Thema" });
      t.onderwerpen.forEach((o) => items.push({
        titel: o.titel, url: onderwerpUrl(t, o), tekst: o.samenvatting + " " + stripHtml(o.inhoud), type: t.titel
      }));
    });
    return items;
  }

  /* Zoeken in de Nederlandse teksten. Staat de site in een andere taal,
     dan vertalen we de zoekterm eerst naar het Nederlands. */
  function zoekResultaten(q) {
    const woorden = norm(q).split(/\s+/).filter(Boolean);
    return searchIndex()
      .map((i) => {
        const titel = norm(i.titel), tekst = norm(i.tekst);
        let score = 0;
        for (const w of woorden) {
          if (titel.includes(w)) score += 3;
          else if (tekst.includes(w)) score += 1;
          else return null;
        }
        return { item: i, score };
      })
      .filter(Boolean);
  }

  function voegSamen(...lijsten) {
    const kaart = new Map();
    lijsten.flat().forEach((r) => {
      const oud = kaart.get(r.item.url + "|" + r.item.titel);
      if (!oud || r.score > oud.score) kaart.set(r.item.url + "|" + r.item.titel, r);
    });
    return [...kaart.values()].sort((x, y) => y.score - x.score);
  }

  async function vertaalNaarNL(q) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4000);
      const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=nl&dt=t&q=" + encodeURIComponent(q);
      const r = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      const j = await r.json();
      return (j[0] || []).map((d) => d[0]).join("").trim();
    } catch (e) {
      return "";
    }
  }

  function toonResultaten(el, results) {
    el.innerHTML = results.length
      ? '<p class="result-count">' + results.length + " resultaat" + (results.length === 1 ? "" : "en") + " gevonden</p><ul class=\"results\">" +
        results.map(({ item }) =>
          '<li><a href="' + item.url + '"><span class="result-type">' + esc(item.type) + "</span><h3>" + esc(item.titel) + "</h3><p>" + esc(item.tekst.trim().slice(0, 180)) + "</p></a></li>"
        ).join("") + "</ul>"
      : '<p class="result-count">Geen resultaten gevonden. Probeer een andere zoekterm of bekijk de <a href="index.html">thema\'s op de homepagina</a>.</p>';
  }

  async function renderZoeken() {
    const el = $("#zoek-resultaten");
    if (!el) return;
    const q = (params.get("q") || "").trim();
    $("#zoek-term").innerHTML = q ? "Resultaten voor “<span class=\"notranslate\" translate=\"no\">" + esc(q) + "</span>”" : "Geef een zoekterm in";
    if (!q) { el.innerHTML = ""; return; }

    const eerst = zoekResultaten(q);
    toonResultaten(el, eerst);

    // Andere taal gekozen, of niets gevonden? Zoek dan ook op de vertaling in het Nederlands.
    if (getTaal() !== "nl" || !eerst.length) {
      const nl = await vertaalNaarNL(q);
      if (nl && norm(nl) !== norm(q)) {
        toonResultaten(el, voegSamen(eerst, zoekResultaten(nl)));
      }
    }
  }

  /* ---------- Voorlezen met luidsprekericoon ---------- */
  const SPREEK_TAAL = {
    nl: "nl-BE", en: "en-GB", fr: "fr-FR", de: "de-DE", es: "es-ES", pt: "pt-PT", it: "it-IT", ar: "ar-SA",
    "zh-CN": "zh-CN", "zh-TW": "zh-TW", iw: "he-IL", jw: "jv-ID", tl: "fil-PH", no: "nb-NO", fa: "fa-IR",
    ku: "ku", ckb: "ckb", ur: "ur-PK", hi: "hi-IN", ru: "ru-RU", uk: "uk-UA", tr: "tr-TR", pl: "pl-PL",
    ro: "ro-RO", sq: "sq-AL", so: "so-SO", ti: "ti-ER", am: "am-ET", ps: "ps-AF", ja: "ja-JP", ko: "ko-KR"
  };
  const SVG_LUIDSPREKER = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const SVG_STOP = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';
  const tts = ("speechSynthesis" in window && window.SpeechSynthesisUtterance) ? window.speechSynthesis : null;
  let actieveKnop = null;

  function kiesStem(taalCode) {
    const lijst = tts.getVoices();
    const volledig = (SPREEK_TAAL[taalCode] || taalCode).toLowerCase();
    const kort = volledig.split("-")[0];
    const gelijk = (v) => v.lang.toLowerCase().replace("_", "-");
    return lijst.find((v) => gelijk(v) === volledig)
      || lijst.find((v) => gelijk(v).split("-")[0] === kort)
      || null;
  }

  function melding(tekst) {
    let n = $(".vk-melding");
    if (!n) { n = document.createElement("div"); n.className = "vk-melding notranslate"; n.setAttribute("role", "status"); document.body.appendChild(n); }
    n.textContent = tekst; n.classList.add("zichtbaar");
    clearTimeout(melding.t); melding.t = setTimeout(() => n.classList.remove("zichtbaar"), 6000);
  }

  function stopVoorlezen() {
    if (!tts) return;
    tts.cancel();
    if (actieveKnop) { actieveKnop.classList.remove("speelt"); actieveKnop.innerHTML = SVG_LUIDSPREKER; actieveKnop.setAttribute("aria-pressed", "false"); actieveKnop = null; }
  }

  function leesVoor(tekst, knop) {
    if (!tts) return;
    if (actieveKnop === knop) { stopVoorlezen(); return; }
    stopVoorlezen();
    tekst = (tekst || "").replace(/\s+/g, " ").trim();
    if (!tekst) return;
    const taalCode = getTaal();
    const stem = kiesStem(taalCode);
    if (!stem && taalCode !== "nl") melding("Op dit toestel is er geen stem voor deze taal. Voeg een stem toe in de instellingen van je telefoon of computer.");
    actieveKnop = knop; knop.classList.add("speelt"); knop.innerHTML = SVG_STOP; knop.setAttribute("aria-pressed", "true");
    const delen = tekst.match(/[^.?!:\u3002\uFF01\uFF1F\u061F]+[.?!:\u3002\uFF01\uFF1F\u061F]?/g) || [tekst];
    delen.forEach((deel, i) => {
      const u = new SpeechSynthesisUtterance(deel.trim());
      u.lang = stem ? stem.lang : (SPREEK_TAAL[taalCode] || taalCode);
      if (stem) u.voice = stem;
      u.rate = 0.9;
      if (i === delen.length - 1) { u.onend = () => { if (actieveKnop === knop) stopVoorlezen(); }; u.onerror = u.onend; }
      tts.speak(u);
    });
  }

  function maakKnop(klasse, label, haalTekst) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "vk-btn notranslate " + klasse;
    b.setAttribute("aria-label", label);
    b.setAttribute("title", label);
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = SVG_LUIDSPREKER;
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); leesVoor(haalTekst(), b); });
    return b;
  }

  const tekstVan = (el) => {
    const c = el.cloneNode(true);
    c.querySelectorAll(".vk-btn, script, style, svg").forEach((n) => n.remove());
    return c.textContent;
  };

  function tekstVanSectie(kop) {
    const niveau = Number(kop.tagName.charAt(1));
    let tekst = tekstVan(kop) + ". ";
    for (let el = kop.nextElementSibling; el; el = el.nextElementSibling) {
      if (/^H[1-6]$/.test(el.tagName) && Number(el.tagName.charAt(1)) <= niveau) break;
      tekst += tekstVan(el) + " ";
    }
    return tekst;
  }

  function voegLuidsprekersToe() {
    if (!tts) return;
    const hoofd = $("#main");
    if (!hoofd) return;
    // Zwevende knop: leest de hele pagina voor.
    const vlot = maakKnop("vk-vlot", "Lees de pagina voor", () => {
      const c = hoofd.cloneNode(true);
      c.querySelectorAll(".vk-btn, script, style, svg, .breadcrumb").forEach((n) => n.remove());
      return c.innerText || c.textContent;
    });
    document.body.appendChild(vlot);
    // Bij tussentitels: leest dat stukje voor.
    hoofd.querySelectorAll(".prose h2, .prose h3").forEach((kop) => kop.appendChild(maakKnop("vk-klein", "Lees dit stukje voor", () => tekstVanSectie(kop))));
    // Bij titels van onderdelen op de pagina.
    hoofd.querySelectorAll(".section-title").forEach((kop) => {
      const intro = kop.nextElementSibling && kop.nextElementSibling.classList.contains("section-intro") ? kop.nextElementSibling : null;
      kop.appendChild(maakKnop("vk-klein", "Lees dit voor", () => tekstVan(kop) + ". " + (intro ? tekstVan(intro) : "")));
    });
    // Bij de tegels.
    hoofd.querySelectorAll(".card").forEach((kaart) => kaart.appendChild(maakKnop("vk-kaart", "Lees deze tegel voor", () => tekstVan(kaart))));
    // Bij elke vraag.
    hoofd.querySelectorAll(".faq-item").forEach((item) => {
      const sum = item.querySelector("summary");
      sum.appendChild(maakKnop("vk-vraag", "Lees deze vraag voor", () => tekstVan(item)));
    });
    // Bij de kaders met rechten en plichten.
    hoofd.querySelectorAll(".rp-card").forEach((kader) => { const h = kader.querySelector("h3"); if (h) h.appendChild(maakKnop("vk-klein", "Lees dit voor", () => tekstVan(kader))); });
    window.addEventListener("beforeunload", () => tts.cancel());
    tts.getVoices();
    if (tts.onvoiceschanged !== undefined) tts.onvoiceschanged = () => {};
  }

  /* ---------- Start ---------- */
  renderHeader();
  renderFooter();
  renderHome();
  renderThema();
  renderOnderwerp();
  renderZoeken();
  voegLuidsprekersToe();
  loadGoogleTranslate();
})();
