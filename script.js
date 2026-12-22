document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation: works on every page that has the matching IDs.
  const menuButton = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const opening = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", !opening);
      mobileMenu.classList.toggle("flex", opening);
      menuButton.setAttribute("aria-expanded", String(opening));
      menuButton.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
      menuButton.textContent = opening ? "✕" : "☰";
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.textContent = "☰";
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      }
    });
  }

  document.querySelectorAll("[data-current-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const showResult = (element, message, good = false) => {
    if (!element) return;
    element.className = "mt-4 rounded-xl border p-4 " +
      (good ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200" :
              "border-amber-500/40 bg-amber-500/10 text-amber-100");
    element.textContent = message;
    element.classList.remove("hidden");
  };

  const linkForm = document.getElementById("link-check-form");
  if (linkForm) {
    linkForm.addEventListener("submit", event => {
      event.preventDefault();
      const raw = document.getElementById("link-input").value.trim();
      const result = document.getElementById("link-result");
      let parsed;
      try {
        parsed = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
      } catch {
        showResult(result, "This does not look like a valid web address. Check the spelling and try again.");
        return;
      }
      const warnings = [];
      if (parsed.protocol !== "https:") warnings.push("The address does not use HTTPS.");
      if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname)) warnings.push("The address uses a raw IP address instead of a normal domain.");
      if (parsed.hostname.startsWith("xn--") || parsed.hostname.includes(".xn--")) warnings.push("The domain contains encoded international characters; inspect it carefully.");
      const note = warnings.length ? "Potential warning signs: " + warnings.join(" ") : "No basic formatting warning was detected.";
      showResult(result, note + " This is only a browser-side format check, not a live security scan. It cannot confirm that a link is safe.", false);
    });
  }

  const phoneForm = document.getElementById("phone-check-form");
  if (phoneForm) {
    phoneForm.addEventListener("submit", event => {
      event.preventDefault();
      const input = document.getElementById("phone-input").value.trim();
      const digits = input.replace(/[\s()-]/g, "");
      let normalized = digits;
      if (/^0[789][01]\d{8}$/.test(digits)) normalized = "+234" + digits.slice(1);
      else if (/^\+234[789][01]\d{8}$/.test(digits)) normalized = digits;
      else {
        showResult(document.getElementById("phone-result"), "The number does not match the Nigerian mobile formats supported here. Try 08012345678 or +2348012345678.");
        return;
      }
      showResult(document.getElementById("phone-result"), "The number matches a supported Nigerian mobile format: " + normalized + ". This does not identify the owner, network, NIN, SIM registration details, location or virtual-number status.", true);
    });
  }

  const sellerForm = document.getElementById("seller-check-form");
  if (sellerForm) {
    sellerForm.addEventListener("submit", event => {
      event.preventDefault();
      const count = sellerForm.querySelectorAll('input[name="warning"]:checked').length;
      const message = count
        ? count + " warning sign(s) selected. Pause and verify the seller independently before sending money."
        : "No warning signs were selected. That does not prove the seller is genuine; verify business details and reviews independently.";
      showResult(document.getElementById("seller-result"), message + " ScamShield has no live seller-verification database.");
    });
  }

  document.querySelectorAll("#demo-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      showResult(document.getElementById("demo-result"),
        "Preview only: your information has not been sent or saved. A secure backend or form service must be connected before this form can receive submissions.");
      form.reset();
    });
  });
});
