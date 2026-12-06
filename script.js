(() => {
  const cfg = window.STUDIO_CONFIG || {};
  const clean = value => String(value || "").replace(/[<>]/g, "");
  const phone = String(cfg.whatsapp || "").replace(/\D/g, "");
  const wa = (message = "Olá! Gostaria de saber mais sobre os serviços e agendar um horário.") =>
    phone ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(message) : "#contato";
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = wa();
    link.addEventListener("click", event => {
      if (!phone) { event.preventDefault(); alert("Adicione o número de WhatsApp no arquivo config.js para ativar o agendamento."); }
    });
  });
  document.querySelectorAll("[data-instagram]").forEach(link => {
    link.href = cfg.instagram || "#contato";
    if (!cfg.instagram) link.addEventListener("click", e => { e.preventDefault(); alert("Adicione o link do Instagram no arquivo config.js."); });
  });
  document.querySelector("[data-address]").textContent = clean(cfg.address || "Endereço a configurar");
  document.querySelector("[data-hours]").textContent = clean(cfg.hours || "Horários a configurar");
  document.querySelector("[data-phone]").textContent = clean(cfg.phoneDisplay || (phone ? "+" + phone : "WhatsApp a configurar"));
  const maps = document.querySelector("[data-maps]");
  maps.href = cfg.mapsUrl || (cfg.address ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(cfg.address) : "#contato");
  maps.addEventListener("click", e => { if (!cfg.mapsUrl && !cfg.address) { e.preventDefault(); alert("Configure o endereço no arquivo config.js."); } });
  document.querySelectorAll(".brand-name").forEach(el => { el.innerHTML = clean(cfg.brand || "BELLA BROW STUDIO").replace(/\s+/g, " ").replace(" ", " <small>") + "</small>"; });
  const grid = document.getElementById("service-grid");
  (cfg.services || []).forEach((service, index) => {
    const card = document.createElement("article"); card.className = "service-card reveal";
    const image = document.createElement("div"); image.className = "service-photo";
    const img = document.createElement("img"); img.src = service.image; img.alt = "Imagem ilustrativa — " + clean(service.name); img.loading = "lazy";
    const number = document.createElement("span"); number.className = "service-number"; number.textContent = String(index + 1).padStart(2, "0");
    image.append(img, number);
    const info = document.createElement("div"); info.className = "service-info";
    const title = document.createElement("h3"); title.textContent = clean(service.name);
    const desc = document.createElement("p"); desc.textContent = clean(service.description);
    const bottom = document.createElement("div"); bottom.className = "service-bottom";
    const price = document.createElement("span"); price.className = "service-price"; price.textContent = "VALOR DEMONSTRATIVO";
    const amount = document.createElement("strong"); amount.textContent = clean(service.price); price.append(amount);
    const book = document.createElement("a"); book.className = "service-book"; book.textContent = "Agendar ↗"; book.href = wa("Olá! Tenho interesse em " + service.name + ". Gostaria de informações e horários disponíveis.");
    if (!phone) book.addEventListener("click", e => { e.preventDefault(); alert("Configure o WhatsApp no arquivo config.js para ativar o agendamento."); });
    bottom.append(price, book); info.append(title, desc, bottom); card.append(image, info); grid.append(card);
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  const toggle = document.querySelector(".menu-toggle"), nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  document.querySelectorAll(".faq-list details").forEach(item => item.addEventListener("toggle", () => { if (item.open) document.querySelectorAll(".faq-list details").forEach(other => { if (other !== item) other.open = false; }); }));
})();