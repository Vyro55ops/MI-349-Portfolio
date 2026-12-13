/* ==========================================================================
   Full-size image viewer
   Any link with data-lightbox opens its image in a pop-up window with a
   Close button, instead of leaving the page. Without JavaScript the link
   still works and opens the image on its own.
   ========================================================================== */

(function () {
  const links = document.querySelectorAll("a[data-lightbox]");
  if (!links.length || typeof HTMLDialogElement !== "function") return;

  // Build the viewer once and reuse it
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Full-size image");

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "lightbox-close";
  closeButton.textContent = "Close";

  const image = document.createElement("img");

  dialog.append(closeButton, image);
  document.body.append(dialog);

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const thumbnail = link.querySelector("img");
      image.src = link.href;
      image.alt = thumbnail ? thumbnail.alt : "";
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());

  // Clicking the dark area around the image also closes it
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
