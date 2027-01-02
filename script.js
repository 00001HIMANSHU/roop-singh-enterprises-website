(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const yearElement = document.getElementById("year");
  const enquiryForm = document.getElementById("enquiryForm");
  const serviceSelect = document.getElementById("serviceSelect");
  const packageSelect = document.getElementById("packageSelect");
  const formStatus = document.getElementById("formStatus");
  const whatsappNumber = "918799764757";

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Service and package links preselect the relevant option in the enquiry form.
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      if (serviceSelect) serviceSelect.value = link.dataset.service;
    });
  });

  document.querySelectorAll("[data-package]").forEach((link) => {
    link.addEventListener("click", () => {
      if (packageSelect) packageSelect.value = link.dataset.package;
    });
  });

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!enquiryForm.reportValidity()) return;

      const data = new FormData(enquiryForm);
      const clean = (value) => String(value || "").trim();

      const messageLines = [
        "Hello Roop Singh Enterprises, I would like to request a service quotation.",
        "",
        `Name: ${clean(data.get("name"))}`,
        `Phone: ${clean(data.get("phone")) || "Not provided"}`,
        `Society / Company: ${clean(data.get("organisation")) || "Not provided"}`,
        `Service: ${clean(data.get("service"))}`,
        `Package: ${clean(data.get("package")) || "Not sure yet"}`,
        `Site location: ${clean(data.get("location")) || "Not provided"}`,
        `Requirement: ${clean(data.get("message")) || "Please contact me to discuss."}`,
        "",
        "Please let me know the next steps."
      ];

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageLines.join("\n"))}`;

      if (formStatus) {
        formStatus.textContent = "Opening WhatsApp. Please review your enquiry and press Send.";
      }

      const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!newWindow) {
        window.location.href = whatsappUrl;
      }
    });
  }
})();
