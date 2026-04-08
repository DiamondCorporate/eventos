document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("modal-overlay");
  const triggers = document.querySelectorAll(".bullet--interactive");
  const modals = document.querySelectorAll(".modal-card");
  const closeButtons = document.querySelectorAll(".modal-card__close, .modal-close-btn");

  function closeAllModals() {
    modals.forEach((modal) => {
      modal.classList.remove("is-active");
      modal.setAttribute("aria-hidden", "true");
    });

    overlay.classList.remove("is-active");
    document.body.classList.remove("modal-open");
  }

  function openModal(modalId) {
    const targetModal = document.getElementById(modalId);
    if (!targetModal) return;

    closeAllModals();

    overlay.classList.add("is-active");
    targetModal.classList.add("is-active");
    targetModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const modalId = trigger.getAttribute("data-modal");
      openModal(modalId);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeAllModals);
  });

  overlay.addEventListener("click", closeAllModals);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });
});