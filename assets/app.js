(function () {
  var STORAGE_KEY = "acf_preferred_lang";

  function applyLang(lang) {
    var safeLang = lang === "vi" ? "vi" : "en";
    document.documentElement.setAttribute("data-active-lang", safeLang);
    document.documentElement.setAttribute("lang", safeLang);
    var buttons = document.querySelectorAll("[data-set-lang]");
    buttons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === safeLang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === safeLang ? "true" : "false");
    });
    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var saved = null;
    try {
      var params = new URLSearchParams(window.location.search);
      saved = params.get("lang") || localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      saved = null;
    }
    applyLang(saved === "vi" ? "vi" : "en");

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-set-lang"));
      });
    });

    var menuBtn = document.querySelector("[data-menu-toggle]");
    var navLinks = document.querySelector("[data-nav-links]");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        var open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    // Channel language filter on /channels/ (zero cookies, client-side only)
    var filterBtns = document.querySelectorAll("[data-channel-filter]");
    var channelCards = document.querySelectorAll("[data-channel-lang]");
    if (filterBtns.length && channelCards.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-channel-filter");
          filterBtns.forEach(function (b) {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          channelCards.forEach(function (card) {
            var lang = card.getAttribute("data-channel-lang");
            card.style.display = (target === "all" || lang === target) ? "" : "none";
          });
        });
      });
    }
  });
})();
