// МОБИЛЬНОЕ МЕНЮ

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    const opened = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", opened);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// УВЕЛИЧЕНИЕ ФОТОГРАФИЙ

const gallery = document.querySelector(".gallery-grid");
const lightbox = document.querySelector(".lightbox");

if (gallery && lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".close-lightbox");

  const photos = gallery.querySelectorAll(".gallery-item");

  photos.forEach((photo) => {
    photo.addEventListener("click", () => {
      const image = photo.querySelector("img");

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      lightbox.classList.add("open");
    });
  });

  function closeGallery() {
    lightbox.classList.remove("open");
  }

  closeButton.addEventListener("click", closeGallery);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeGallery();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeGallery();
    }
  });
}
