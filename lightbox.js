const lightbox = document.querySelector('.image-lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeButton = document.querySelector('.lightbox-close');
const imageButtons = document.querySelectorAll('.service-image-button');
let lastTrigger;

function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) {
        lastTrigger.focus();
    }
}

imageButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const image = button.querySelector('img');
        lastTrigger = button;
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.alt;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        closeButton.focus();
    });
});

closeButton.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (!lightbox.hidden && event.key === 'Escape') {
        closeLightbox();
    }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("commentForm");
  const commentsList = document.getElementById("commentsList");
  const STORAGE_KEY = "arte_madrid_comments";

  if (!form || !commentsList) return;

  let comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  function renderComments() {
    commentsList.innerHTML = "";
    comments.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "comment-card";

      const message = document.createElement("p");
      message.className = "comment-text";
      message.textContent = `“${item.comment}”`;

      const footer = document.createElement("div");
      footer.className = "comment-footer";

      const author = document.createElement("span");
      author.className = "comment-author";
      author.textContent = `- ${item.name}`;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "comment-delete";
      deleteBtn.textContent = "Delete";
      deleteBtn.setAttribute("aria-label", `Delete comment by ${item.name}`);

      deleteBtn.addEventListener("click", () => {
        comments.splice(index, 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
        renderComments();
      });

      footer.appendChild(author);
      footer.appendChild(deleteBtn);

      card.appendChild(message);
      card.appendChild(footer);
      commentsList.appendChild(card);
    });
  }

  renderComments();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("commentAuthor");
    const messageInput = document.getElementById("commentMessage");

    const name = nameInput ? nameInput.value.trim() : "";
    const comment = messageInput ? messageInput.value.trim() : "";

    if (!name || !comment) return;

    comments.unshift({ name, comment });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));

    renderComments();
    form.reset();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const consultForm = document.getElementById("consultationForm");
  const confirmationBox = document.getElementById("consultationConfirmation");
  const resetBtn = document.getElementById("resetConsultationBtn");

  if (!consultForm || !confirmationBox) return;

  consultForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const checkedServices = consultForm.querySelectorAll('input[name="services"]:checked');
    if (checkedServices.length === 0) {
      alert("Please select at least one service you are interested in.");
      return;
    }

    consultForm.hidden = true;
    confirmationBox.hidden = false;
    confirmationBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      consultForm.reset();
      confirmationBox.hidden = true;
      consultForm.hidden = false;
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const consultForm = document.getElementById("consultationForm");
  const confirmationBox = document.getElementById("consultationConfirmation");
  const resetBtn = document.getElementById("resetConsultationBtn");

  if (!consultForm || !confirmationBox) return;

  consultForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const checkedServices = consultForm.querySelectorAll('input[name="services"]:checked');
    if (checkedServices.length === 0) {
      alert("Please select at least one service you are interested in.");
      return;
    }

    const submitBtn = consultForm.querySelector(".consultation-submit-btn");
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "SENDING...";

    const formData = new FormData(consultForm);
    // Combine all checked services into one readable field for the email
    const selectedServices = Array.from(checkedServices)
      .map((cb) => cb.value)
      .join(", ");
    formData.delete("services");
    formData.append("services", selectedServices);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        consultForm.hidden = true;
        confirmationBox.hidden = false;
        confirmationBox.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        alert("Web3Forms Error: " + (result.message || "Unknown error"));
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      consultForm.reset();
      confirmationBox.hidden = true;
      consultForm.hidden = false;
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openConsultationModal");
  const closeBtn = document.getElementById("closeConsultationModal");
  const modal = document.getElementById("consultationModal");

  if (!openBtn || !modal) return;

  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.hidden = false;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  });

  const hideModal = () => {
    modal.hidden = true;
    modal.style.display = "none";
    document.body.style.overflow = "";
  };

  if (closeBtn) {
    closeBtn.addEventListener("click", hideModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      hideModal();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openConsultationModal");
  const closeBtn = document.getElementById("closeConsultationModal");
  const modal = document.getElementById("consultationModal");

  if (!openBtn || !modal) return;

  function openConsultationPopup(e) {
    if (e) e.preventDefault();
    modal.hidden = false;
    modal.classList.add("is-open");
    modal.style.display = "flex";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }

  function closeConsultationPopup() {
    modal.classList.remove("is-open");
    modal.hidden = true;
    modal.style.display = "none";
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", openConsultationPopup);

  if (closeBtn) {
    closeBtn.addEventListener("click", closeConsultationPopup);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeConsultationPopup();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeConsultationPopup();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".portfolio-filters .filter-tab");
  const portfolioCards = document.querySelectorAll(".portfolio-grid .portfolio-card");

  if (!filterButtons.length || !portfolioCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      portfolioCards.forEach((card) => {
        const matches = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
});