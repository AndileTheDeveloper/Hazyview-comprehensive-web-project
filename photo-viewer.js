(() => {
  const photoLinks = Array.from(
    document.querySelectorAll(
      ".photo-grid .photo-card a[href]:not([href$='.html']):not([href*='.html#']), .gallery-grid .gallery-card a[href]:not([href$='.html']):not([href*='.html#'])",
    ),
  );

  if (!photoLinks.length || !("HTMLDialogElement" in window)) {
    return;
  }

  const dialog = document.createElement("dialog");
  dialog.className = "photo-viewer";
  dialog.setAttribute("aria-label", "Photo viewer");

  const image = document.createElement("img");
  image.className = "photo-viewer-image";

  const closeButton = document.createElement("button");
  closeButton.className = "photo-viewer-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close photo");
  closeButton.textContent = "×";

  const previousButton = document.createElement("button");
  previousButton.className = "photo-viewer-previous";
  previousButton.type = "button";
  previousButton.setAttribute("aria-label", "Previous photo");
  previousButton.textContent = "‹";

  const nextButton = document.createElement("button");
  nextButton.className = "photo-viewer-next";
  nextButton.type = "button";
  nextButton.setAttribute("aria-label", "Next photo");
  nextButton.textContent = "›";

  dialog.append(image, closeButton, previousButton, nextButton);
  document.body.append(dialog);

  let activeLink = null;
  let activeIndex = 0;

  const showPhoto = (index) => {
    activeIndex = (index + photoLinks.length) % photoLinks.length;
    const link = photoLinks[activeIndex];
    const thumbnail = link.querySelector("img");

    image.src = link.href;
    image.alt = thumbnail ? thumbnail.alt : "";
    link.setAttribute("aria-haspopup", "dialog");

    if (!dialog.open) {
      activeLink = link;
      dialog.showModal();
      closeButton.focus();
    }
  };

  photoLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showPhoto(index);
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  previousButton.addEventListener("click", () => showPhoto(activeIndex - 1));
  nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    if (activeLink) {
      activeLink.focus();
      activeLink = null;
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(activeIndex + 1);
    }
  });
})();
