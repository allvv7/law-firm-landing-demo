// Bellini & Carter (Demo) - JS simples para:
// 1) Menu mobile
// 2) FAQ accordion
// 3) Reveal on scroll
// 4) Form -> gerar mensagem WhatsApp (modo demo)

(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // MENU MOBILE
  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.querySelector(".mobile-nav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;

      // Trava scroll quando menu abre (opcional leve)
      document.body.style.overflow = expanded ? "" : "hidden";
    });

    // Fechar menu ao clicar em link
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        document.body.style.overflow = "";
      });
    });
  }

  // FAQ ACCORDION
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq__q");
      if (!btn) return;

      const item = btn.closest(".faq__item");
      const answer = item.querySelector(".faq__a");
      const icon = btn.querySelector(".faq__icon");

      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // Fecha todos (accordion)
      faqList.querySelectorAll(".faq__q").forEach((b) => b.setAttribute("aria-expanded", "false"));
      faqList.querySelectorAll(".faq__a").forEach((a) => (a.hidden = true));
      faqList.querySelectorAll(".faq__icon").forEach((i) => (i.textContent = "+"));

      // Abre o atual se estava fechado
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
        icon.textContent = "–";
      }
    });
  }

  // REVEAL ON SCROLL
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));

  // FORM -> WHATSAPP (DEMO)
  const form = document.getElementById("leadForm");
  const err = document.getElementById("formError");

  // 👉 Para transformar em real depois:
  // Troque esse número pelo seu (com DDI 55 + DDD + número, sem espaços/traços).
  // Ex: "5599999999999"
  const WHATSAPP_NUMBER = "5500000000000"; // demo

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (err) err.hidden = true;

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const city = String(data.get("city") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (name.length < 2 || city.length < 2 || message.length < 10) {
        if (err) err.hidden = false;
        return;
      }

      const text =
        `Olá! Me chamo ${name}. Sou de ${city}.\n\n` +
        `Situação: ${message}\n\n` +
        `Gostaria de uma avaliação inicial e um checklist de documentos.`;

      // Se número for demo, não tenta abrir WhatsApp real: só alerta e copia.
      if (WHATSAPP_NUMBER === "5500000000000") {
        navigator.clipboard?.writeText(text).catch(() => {});
        alert("Modo demo: mensagem copiada. Troque o número no script.js para abrir o WhatsApp real.");
        return;
      }

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
})();
function demoToast(msg = "Ação simulada (projeto de portfólio).") {
  const el = document.createElement("div");
  el.textContent = msg;
  el.style.position = "fixed";
  el.style.bottom = "20px";
  el.style.left = "50%";
  el.style.transform = "translateX(-50%)";
  el.style.padding = "10px 14px";
  el.style.borderRadius = "12px";
  el.style.background = "rgba(0,0,0,.7)";
  el.style.color = "#fff";
  el.style.zIndex = "9999";
  el.style.fontFamily = "Inter, Arial, sans-serif";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

document.querySelectorAll('[data-demo]').forEach(btn => {
  btn.addEventListener('click', () => demoToast());
});
