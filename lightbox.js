  const SERVICE_PACKAGES = {
    "Weddings": {
      title: "Wedding Planning & Production",
      note: "*Starting rates — custom packages available based on scope & guest count.",
      tiers: [
        { name: "Day-of coordination", price: "$950" },
        { name: "Month-of coordination", price: "$1,600" },
        { name: "Full-service planning", price: "$3,200+" }
      ]
    },
    "Cultural Events": {
      title: "Event Planning & Production",
      note: "*Starting rates — custom packages available based on venue & production scale.",
      tiers: [
        { name: "Milestone & private celebrations", price: "$750" },
        { name: "Cultural & community showcases", price: "$1,400" },
        { name: "Full-scale production & vendor management", price: "$2,500+" }
      ]
    },
    "Photography": {
      title: "Photography",
      note: "*Includes high-resolution edited gallery & print release.",
      tiers: [
        { name: "Portrait & engagement session (2 hrs)", price: "$450" },
        { name: "Half-day event coverage (4 hrs)", price: "$950" },
        { name: "Full-day wedding & event coverage (8 hrs)", price: "$1,850+" }
      ]
    },
    "Films": {
      title: "Videography & Cinematography",
      note: "*Includes licensed music, color grading & digital delivery.",
      tiers: [
        { name: "Social highlight reel (1–2 mins)", price: "$600" },
        { name: "Half-day cinematic coverage (4 hrs)", price: "$1,200" },
        { name: "Full-day feature film + highlight (8 hrs)", price: "$2,200+" }
      ]
    },
    "Beauty": {
      title: "Hair, Makeup & Styling",
      note: "*On-location bridal & event styling; travel fees may apply outside metro area.",
      tiers: [
        { name: "Event glam (hair & makeup)", price: "$220" },
        { name: "Bridal preview + wedding day glam", price: "$480" },
        { name: "Bridal party & group styling package", price: "$850+" }
      ]
    },
    "Graphic Design & Creative Direction": {
      title: "Graphic Design & Creative Direction",
      note: "*Custom print-ready & digital deliverables tailored to your event theme.",
      tiers: [
        { name: "Invitation suite & save-the-dates", price: "$350" },
        { name: "Event signage, menus & program design", price: "$550" },
        { name: "Full event branding & creative direction", price: "$1,100+" }
      ]
    }
  };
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

document.addEventListener("DOMContentLoaded", () => {

  const pricingModal = document.getElementById("servicePricingModal");
  const pricingTitle = document.getElementById("pricingModalTitle");
  const pricingNote = document.getElementById("pricingModalNote");
  const pricingTiers = document.getElementById("pricingModalTiers");
  const closePricingBtn = document.getElementById("closePricingModal");
  const requestFromPricingBtn = document.getElementById("requestFromPricingBtn");
  const consultModal = document.getElementById("consultationModal");

  let activeServiceName = "";

  function syncScrollLock() {
    const pricingOpen = pricingModal && !pricingModal.hidden;
    const consultOpen = consultModal && !consultModal.hidden;
    const lightboxOpen = lightbox && !lightbox.hidden;
    const locked = Boolean(pricingOpen || consultOpen || lightboxOpen);
    document.documentElement.style.overflow = locked ? "hidden" : "";
    document.body.style.overflow = locked ? "hidden" : "";
  }

  function openPricingModal(serviceKey) {
    const pkg = SERVICE_PACKAGES[serviceKey];
    if (!pkg || !pricingModal) return;

    activeServiceName = serviceKey;
    if (pricingTitle) pricingTitle.textContent = pkg.title;
    if (pricingNote) pricingNote.textContent = pkg.note;

    if (pricingTiers) {
      pricingTiers.innerHTML = "";
      pkg.tiers.forEach((tier) => {
        const row = document.createElement("div");
        row.className = "pricing-tier-row";

        const nameEl = document.createElement("span");
        nameEl.textContent = tier.name;

        const priceEl = document.createElement("strong");
        priceEl.textContent = tier.price;

        row.append(nameEl, priceEl);
        pricingTiers.appendChild(row);
      });
    }

    pricingModal.hidden = false;
    pricingModal.style.display = "flex";
    syncScrollLock();
  }

 function closePricingModal() {
  if (!pricingModal) return;
  pricingModal.hidden = true;
  pricingModal.classList.remove("is-open", "open", "active");
  pricingModal.style.display = "";
  syncScrollLock();
}

  function openConsultWithService(serviceName) {
    if (!consultModal) return;
    if (serviceName) {
      const checkbox = consultModal.querySelector(
        `input[name="services"][value="${CSS.escape(serviceName)}"]`
      );
      if (checkbox) checkbox.checked = true;
    }
    consultModal.hidden = false;
    consultModal.classList.add("is-open");
    consultModal.style.display = "flex";
    syncScrollLock();
  }

   document.addEventListener("click", (e) => {
    const serviceLink = e.target.closest(
      ".creative-service-link, .service-service-link, [data-service]"
    );
        if (serviceLink) {
      const rawKey = (serviceLink.dataset.service || "").trim();
      const normalizedKey = rawKey
        .toLowerCase()
        .replace(/[^a-z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
      const key = SERVICE_PACKAGES[rawKey] ? rawKey : normalizedKey;

      if (!SERVICE_PACKAGES[key] || !pricingModal) return;
      e.preventDefault();
      openPricingModal(key);
      return;
    }


    if (e.target.closest("#closePricingModal")) {
      closePricingModal();
      return;
    }

    if (pricingModal && e.target === pricingModal) {
      closePricingModal();
      return;
    }

    const requestBtn = e.target.closest("#requestFromPricingBtn");
    if (requestBtn) {
      e.preventDefault();
      const selected = typeof activeServiceName === "string" ? activeServiceName : "";
      closePricingModal();
      if (typeof openConsultWithService === "function") {
        openConsultWithService(selected);
      }
    }
  });
 });


const EVENT_PACKAGES = {
  "Weddings": {
    subtitle: "Ceremony, reception & cultural coordination",
    highlights: ["Timeline planning", "Vendor coordination", "Guest flow"],
    cta: "Book Consultation"
  },
  "Films": {
    subtitle: "Highlight reels, full coverage & storytelling",
    highlights: ["Multi-cam setup", "Color grading", "Teaser edit"],
    cta: "Request Film Quote"
  },
  "Cultural Events": {
    subtitle: "Heritage showcases, gatherings & traditions",
    highlights: ["Stage cues", "Program pacing", "Audio/visual check"],
    cta: "Plan Cultural Event"
  },
  "Fundraising Events": {
    subtitle: "Galas, charity drives & donor experiences",
    highlights: ["Run-of-show", "Sponsor spotlights", "Check-in flow"],
    cta: "Plan Fundraiser"
  },
  "Photography": {
    subtitle: "Portraits, editorial & live event coverage",
    highlights: ["Shot list prep", "Lighting plan", "Curated gallery"],
    cta: "Book Session"
  },
  "Beauty": {
    subtitle: "Bridal prep, editorial glam & touch-up schedules",
    highlights: ["Trial run", "On-site schedule", "Look transitions"],
    cta: "Reserve Beauty Slot"
  }
};

const plannerState = {
  type: "Weddings",
  date: "",
  guests: 100,
  addons: []
};

function buildPlannerSummary() {
  const pkg = EVENT_PACKAGES[plannerState.type] || {};
  const addonsText = plannerState.addons.length ? plannerState.addons.join(", ") : "None selected";
  return [
    `Event: ${plannerState.type}`,
    `Date: ${plannerState.date || "Flexible"}`,
    `Guests: ${plannerState.guests}`,
    `Add-ons: ${addonsText}`,
    pkg.subtitle ? `Focus: ${pkg.subtitle}` : ""
  ].filter(Boolean).join(" • ");
}

const ADDON_OPTIONS = ["Photo/Video", "MC/Host", "Custom Decor", "Livestream"];

function renderPlanner() {
  const section = document.getElementById("planYourOwnSection");
  const typesEl = document.getElementById("plannerTypes");
  const addonsEl = document.getElementById("plannerAddons");
  const dateEl = document.getElementById("plannerDate");
  const guestsEl = document.getElementById("plannerGuests");
  const summaryEl = document.getElementById("plannerSummary");
  if (!section || !typesEl || !addonsEl || !summaryEl) return;

  typesEl.innerHTML = Object.keys(EVENT_PACKAGES)
    .map((type) => {
      const active = type === plannerState.type ? ' aria-pressed="true"' : "";
      return `<button type="button" data-planner-type="${type}"${active}>${type}</button>`;
    })
    .join("");

  addonsEl.innerHTML = ADDON_OPTIONS
    .map((addon) => {
      const checked = plannerState.addons.includes(addon) ? "checked" : "";
      return `<label><input type="checkbox" value="${addon}" ${checked}> ${addon}</label>`;
    })
    .join("");

  if (dateEl) dateEl.value = plannerState.date;
  if (guestsEl) guestsEl.value = plannerState.guests;
  summaryEl.textContent = buildPlannerSummary();
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest(
    "#planYourOwnBtn, .project-plan-btn, [data-plan-open], a[href*='plan']"
  );
  if (trigger) {
    const modal = document.getElementById("projectModal");
    if (modal) {
      modal.hidden = true;
      modal.classList.remove("is-open", "open", "active");
    }

        const plannerModal = document.getElementById("planYourOwnModal");
    if (plannerModal) {
      plannerModal.hidden = false;
      plannerModal.classList.add("is-open");
    }
    section.hidden = false;
    section.style.display = "block";
    renderPlanner();
    return;
  } 
   const closeBtn = e.target.closest("#closePlannerModal");
  const isBackdrop = e.target.id === "planYourOwnModal";
  if (closeBtn || isBackdrop) {
    const plannerModal = document.getElementById("planYourOwnModal");
    if (plannerModal) {
      plannerModal.classList.remove("is-open");
      plannerModal.hidden = true;
    }
    return;
  }
    const plannerCta = e.target.closest("#plannerContinueBtn");
  if (plannerCta) {
    const plannerModal = document.getElementById("planYourOwnModal");
    const consultModal = document.getElementById("consultationModal");
    if (plannerModal) {
      plannerModal.classList.remove("is-open");
      plannerModal.hidden = true;
    }
    if (consultModal) {
      consultModal.hidden = false;
      consultModal.classList.add("is-open", "open", "active");
    }
    return;
  }



  const typeBtn = e.target.closest("[data-planner-type]");
  if (typeBtn) {
    plannerState.type = typeBtn.dataset.plannerType;
    renderPlanner();
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "plannerDate") {
    plannerState.date = e.target.value;
    renderPlanner();
  } else if (e.target.id === "plannerGuests") {
    plannerState.guests = Number(e.target.value) || 1;
    renderPlanner();
  } else if (e.target.closest("#plannerAddons input[type='checkbox']")) {
    plannerState.addons = [...document.querySelectorAll("#plannerAddons input[type='checkbox']:checked")].map(
      (cb) => cb.value
    );
    renderPlanner();
  }
});



const PROJECT_GALLERIES = {
  "A Fusion of Love, Faith & Culture": [
    { src: "https://picsum.photos/id/1015/900/600", alt: "Weddings photo 1" },
    { src: "https://picsum.photos/id/1018/900/600", alt: "Weddings photo 2" },
    { src: "https://picsum.photos/id/1025/900/600", alt: "Weddings photo 3" }
  ],
  "Celebrating 70 Remarkable Years": [
    { src: "https://picsum.photos/id/1035/900/600", alt: "Films photo 1" },
    { src: "https://picsum.photos/id/1039/900/600", alt: "Films photo 2" },
    { src: "https://picsum.photos/id/1043/900/600", alt: "Films photo 3" }
  ],
  "Cultural Events": [
    { src: "https://picsum.photos/id/1050/900/600", alt: "Cultural Events photo 1" },
    { src: "https://picsum.photos/id/1056/900/600", alt: "Cultural Events photo 2" },
    { src: "https://picsum.photos/id/1060/900/600", alt: "Cultural Events photo 3" }
  ],
  "Fundraising Events": [
    { src: "https://picsum.photos/id/1067/900/600", alt: "Fundraising Events photo 1" },
    { src: "https://picsum.photos/id/1074/900/600", alt: "Fundraising Events photo 2" },
    { src: "https://picsum.photos/id/1080/900/600", alt: "Fundraising Events photo 3" }
  ],
  "Portraits & Lifestyle": [
    { src: "https://picsum.photos/id/1084/900/600", alt: "Photography photo 1" },
    { src: "https://picsum.photos/id/1081/900/600", alt: "Photography photo 2" },
    { src: "https://picsum.photos/id/1062/900/600", alt: "Photography photo 3" }
  ],
  "Beauty & Editorial": [
    { src: "https://picsum.photos/id/1027/900/600", alt: "Beauty photo 1" },
    { src: "https://picsum.photos/id/1011/900/600", alt: "Beauty photo 2" },
    { src: "https://picsum.photos/id/1005/900/600", alt: "Beauty photo 3" }
  ]
};


function renderProjectGallery(images = [], title = "") {
  const gallery = document.getElementById("projectModalGallery");
  const hero = document.getElementById("projectModalHero");
  const thumbs = document.getElementById("projectModalThumbs");
  if (!gallery || !hero || !thumbs) return;

  if (!images.length) {
    gallery.hidden = true;
    hero.removeAttribute("src");
    thumbs.innerHTML = "";
    return;
  }

  gallery.hidden = false;
  thumbs.innerHTML = "";

  const setActive = (index) => {
    const item = images[index];
    hero.src = item.src;
    hero.alt = item.alt || title;
    thumbs.querySelectorAll(".project-modal-thumb").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
    });
  };

  images.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "project-modal-thumb";
    btn.setAttribute("aria-label", `View photo ${index + 1} of ${title}`);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt || `${title} photo ${index + 1}`;

    btn.appendChild(img);
    btn.addEventListener("click", () => setActive(index));
    thumbs.appendChild(btn);
  });

  setActive(0);
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest(
    ".portfolio-card .view-project, .portfolio-card [data-project], .portfolio-card button, .portfolio-card a"
  );
  if (!trigger) return;

  const card = trigger.closest(".portfolio-card");
  if (!card) return;

  const titleEl = card.querySelector("h3, h2, .portfolio-title");
  const title = (
    trigger.dataset.project ||
    card.dataset.project ||
    (titleEl ? titleEl.textContent.trim() : "")
  ).trim();

  const cardImg = card.querySelector("img");
  const configuredPhotos = PROJECT_GALLERIES[title];
  const photos =
    configuredPhotos && configuredPhotos.length
      ? configuredPhotos
      : cardImg && cardImg.getAttribute("src")
        ? [{ src: cardImg.getAttribute("src"), alt: cardImg.alt || title }]
        : [];

  // Slight delay lets any inline/existing modal opener run first before rendering
  requestAnimationFrame(() => {
    renderProjectGallery(photos, title);
  });
});

document.addEventListener("click", (e) => {
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  if (e.target.closest("#projectModal .modal-close-btn, #projectModal .site-modal-close, [data-close-modal]")) {
    modal.hidden = true;
    modal.classList.remove("is-open", "open", "active");
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    document.body.classList.remove("modal-open", "no-scroll");
  }

  if (e.target.closest("#planFromProjectBtn")) {
    modal.hidden = true;
    modal.classList.remove("is-open", "open", "active");
    const consult = document.getElementById("consultationModal");
    if (consult) {
      consult.hidden = false;
      consult.classList.add("is-open", "open", "active");
    }
  }
});

(() => {
  const modal = document.getElementById("projectModal");
  const titleEl = document.getElementById("projectModalTitle");
  if (!modal || !titleEl || typeof renderProjectGallery !== "function" || typeof PROJECT_GALLERIES === "undefined") {
    return;
  }

  const syncNow = () => {
    const title = titleEl.textContent.trim();
    const images = PROJECT_GALLERIES[title];
    if (images && images.length) {
      renderProjectGallery(images, title);
    }
  };

  document.addEventListener(
  "click",
  (e) => {
    if (e.target.closest("#projectModalThumbs, .project-modal-thumb, #projectModalGallery")) return;
    if (!e.target.closest("a, button, [role='button']")) return;
    [0, 50, 200].forEach((ms) => setTimeout(syncNow, ms));
  },
  true
);

})();

document.addEventListener("DOMContentLoaded", () => {
  const pricingModal = document.getElementById("pricingModal");
  const pricingTitle = document.getElementById("pricingModalTitle");
  const pricingTiers = document.getElementById("pricingModalTiers");
  const pricingNote = document.getElementById("pricingModalNote");
  const closePricingBtn = document.getElementById("closePricingModal");
  const requestFromPricingBtn = document.getElementById("requestFromPricingBtn");

  if (!pricingModal) return;

  function closePricingModal() {
    pricingModal.classList.remove("is-open");
    pricingModal.classList.add("hidden");
    pricingModal.style.display = "none";
    pricingModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openPricingModal(serviceKey) {
    // Match exact key OR case-insensitive key (fixes "cultural events" vs "Cultural Events")
    const matchedKey = Object.keys(SERVICE_PACKAGES).find(
      (k) => k.toLowerCase() === serviceKey.trim().toLowerCase()
    );
    const pkg = SERVICE_PACKAGES[matchedKey];
    if (!pkg) return;

    pricingTitle.textContent = pkg.title;
    pricingNote.textContent = pkg.note;
    pricingTiers.innerHTML = pkg.tiers
      .map(
        (t) =>
          `<div class="pricing-tier"><span>${t.name}</span><strong>${t.price}</strong></div>`
      )
      .join("");

    pricingModal.classList.remove("hidden");
    pricingModal.classList.add("is-open");
    pricingModal.style.display = "flex";
    pricingModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  // Open when clicking any "Services & Pricing" link
  document.querySelectorAll(".creative-service-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openPricingModal(link.dataset.service || "");
    });
  });

  // Close with X button
  if (closePricingBtn) {
    closePricingBtn.addEventListener("click", closePricingModal);
  }

  // Close when clicking the dimmed backdrop
  pricingModal.addEventListener("click", (e) => {
    if (e.target === pricingModal || e.target.hasAttribute("data-close-pricing")) {
      closePricingModal();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pricingModal.classList.contains("is-open")) {
      closePricingModal();
    }
  });

  // Optional: "Request Consultation" button inside pricing modal
  if (requestFromPricingBtn) {
    requestFromPricingBtn.addEventListener("click", () => {
      closePricingModal();
      const consultOpen = document.getElementById("openConsultationModal");
      if (consultOpen) consultOpen.click();
    });
  }
});
