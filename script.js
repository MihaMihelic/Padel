function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.remove("open");
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("open");
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("show");
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("show");
  }
}

function submitAndClose(event, modalId) {
  event.preventDefault();
  closeModal(modalId);
}

function closeNewsletter() {
  const newsletter = document.getElementById("newsletter");
  if (newsletter) {
    newsletter.style.display = "none";
  }
}

function submitNewsletter(event) {
  event.preventDefault();
  closeNewsletter();
}

window.addEventListener("click", function (event) {
  const modals = document.querySelectorAll(".modal-overlay");
  modals.forEach((modal) => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

window.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  setTimeout(() => {
    closeNewsletter();
  }, 25000);
});