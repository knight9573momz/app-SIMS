/**
 * SIMS — Vanilla JS Interactions
 * Handles: Dark mode toggle (localStorage), mobile header hamburger toggle,
 * user avatar & nav dropdowns, sub-navigation tabs, table sort toggles,
 * modals/drawers, and form validation display.
 */
(function () {
  "use strict";

  const THEME_KEY = "sims-theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      toggleBtn.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  function initThemeToggle() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }
  }

  function initMobileHeaderMenu() {
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const panel = document.getElementById("mobile-nav-panel");
    if (menuBtn && panel) {
      menuBtn.addEventListener("click", function () {
        const isOpen = panel.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  }

  function initDropdowns() {
    document.addEventListener("click", function (e) {
      const trigger = e.target.closest("[data-dropdown-toggle]");
      if (trigger) {
        const targetId = trigger.getAttribute("data-dropdown-toggle");
        const menu = document.getElementById(targetId);
        if (menu) {
          const isOpen = menu.classList.toggle("open");
          trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
        return;
      }
      document.querySelectorAll(".dropdown-menu.open").forEach(function (menu) {
        if (!menu.contains(e.target)) {
          menu.classList.remove("open");
        }
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tab-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const group = btn.closest("[data-tabs]") || document;
        const targetId = btn.getAttribute("data-tab-target");
        group.querySelectorAll("[data-tab-target]").forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        document.querySelectorAll(".tab-panel").forEach(function (panel) {
          panel.classList.toggle("active", panel.id === targetId);
        });
      });
    });
  }

  function initTableSort() {
    document.querySelectorAll(".sort-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const current = btn.getAttribute("data-sort");
        const next = current === "asc" ? "desc" : "asc";
        document.querySelectorAll(".sort-btn").forEach(function (other) {
          if (other !== btn) other.removeAttribute("data-sort");
        });
        btn.setAttribute("data-sort", next);
      });
    });
  }

  function initModalsAndDrawers() {
    document.querySelectorAll("[data-open-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const el = document.getElementById(btn.getAttribute("data-open-target"));
        if (el) el.classList.add("open");
      });
    });
    document.querySelectorAll("[data-close-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const el = document.getElementById(btn.getAttribute("data-close-target"));
        if (el) el.classList.remove("open");
      });
    });
  }

  function initFormValidation() {
    document.querySelectorAll("form[data-validate]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        let valid = true;
        form.querySelectorAll("[required]").forEach(function (field) {
          const errEl = form.querySelector('[data-valmsg-for="' + field.name + '"]');
          if (!field.value.trim()) {
            valid = false;
            field.classList.add("is-invalid");
            if (errEl) errEl.textContent = "This field is required.";
          } else {
            field.classList.remove("is-invalid");
            if (errEl) errEl.textContent = "";
          }
        });
        if (!valid) e.preventDefault();
      });
    });
  }

  function initConfirmForms() {
    document.querySelectorAll("form[data-confirm]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        const message = form.getAttribute("data-confirm");
        if (message && !window.confirm(message)) {
          e.preventDefault();
        }
      });
    });
  }

  function initAccessibility() {
    const scale = document.querySelector("[data-font-scale]");
    const contrast = document.querySelector("[data-contrast-toggle]");

    if (scale) {
      const savedScale = localStorage.getItem("sims-font-scale");
      if (savedScale) {
        scale.value = savedScale;
        document.documentElement.style.fontSize = savedScale + "%";
      }
      scale.addEventListener("change", function () {
        localStorage.setItem("sims-font-scale", scale.value);
        document.documentElement.style.fontSize = scale.value + "%";
      });
    }

    if (contrast) {
      const savedContrast = localStorage.getItem("sims-contrast") === "high";
      contrast.checked = savedContrast;
      document.documentElement.setAttribute("data-contrast", savedContrast ? "high" : "normal");
      contrast.addEventListener("change", function () {
        const high = contrast.checked;
        localStorage.setItem("sims-contrast", high ? "high" : "normal");
        document.documentElement.setAttribute("data-contrast", high ? "high" : "normal");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMobileHeaderMenu();
    initDropdowns();
    initTabs();
    initTableSort();
    initModalsAndDrawers();
    initFormValidation();
    initConfirmForms();
    initAccessibility();
  });
})();