const lightbox = document.querySelector('.image-lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeButton = document.querySelector('.lightbox-close');
const imageButtons = document.querySelectorAll('.service-image-button');
let lastTrigger;

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (lastTrigger) {
    lastTrigger.focus();
  }
}

if (lightbox && lightboxImage && lightboxCaption && closeButton) {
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
}

// --- Dynamic Comments ---
const commentForm = document.querySelector('.contact-form');
const commentsList = document.getElementById('commentsList');
const STORAGE_KEY = 'arte_madrid_comments';

if (commentForm && commentsList) {
  let comments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  function renderComments() {
    commentsList.innerHTML = '';
    comments.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'comment-card';

      const author = document.createElement('div');
      author.className = 'comment-author';
      author.textContent = item.name;

      const message = document.createElement('div');
      message.className = 'comment-text';
      message.textContent = item.comment;

      card.appendChild(author);
      card.appendChild(message);
      commentsList.appendChild(card);
    });
  }

  renderComments();

  commentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = commentForm.querySelector('input[type="text"]');
    const messageInput = commentForm.querySelector('textarea');

    const name = nameInput ? nameInput.value.trim() : '';
    const comment = messageInput ? messageInput.value.trim() : '';

    if (!name || !comment) return;

    comments.unshift({ name, comment });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));

    renderComments();
    commentForm.reset();
  });
}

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