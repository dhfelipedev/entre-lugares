const memories = window.MEMORIES;
const status = document.querySelector("#site-status");

function showStatus(message) {
  if (!status) return;
  status.textContent = message;
  status.hidden = false;
}

function showEmpty(elementId, visible) {
  const element = document.getElementById(elementId);
  if (element) element.hidden = !visible;
}

function makePlaceCard(place, category) {
  const card = document.createElement("article");
  card.className = "memory-card";

  if (place.image) {
    const image = document.createElement("img");
    image.className = "memory-card-image";
    image.src = place.image;
    image.alt = place.name;
    image.loading = "lazy";
    card.append(image);
  }

  const marker = document.createElement("span");
  marker.className = "card-mark";
  marker.setAttribute("aria-hidden", "true");
  marker.textContent = category === "visited" ? "♡" : "☁";

  const title = document.createElement("h3");
  title.textContent = place.name;
  card.append(marker, title);

  if (place.visitedOn) {
    const date = document.createElement("p");
    date.className = "card-date";
    date.textContent = new Intl.DateTimeFormat("es", { dateStyle: "long" }).format(
      new Date(`${place.visitedOn}T12:00:00`)
    );
    card.append(date);
  }

  if (place.note) {
    const note = document.createElement("p");
    note.className = "card-note";
    note.textContent = place.note;
    card.append(note);
  }

  if (category === "wishlist" && place.visited) {
    const label = document.createElement("label");
    label.className = "visited-status";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = true;
    checkbox.disabled = true;

    label.append(checkbox, document.createTextNode("Ya visitado"));
    card.append(label);
  }

  return card;
}

function loadPlaces(category, gridId, emptyId, entries) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  if (!Array.isArray(entries)) {
    showStatus("No pudimos cargar el contenido de esta página.");
    return;
  }

  grid.replaceChildren(...entries.map((place) => makePlaceCard(place, category)));
  showEmpty(emptyId, entries.length === 0);
}

function loadPhotos() {
  const grid = document.querySelector("#photos-grid");
  if (!grid) return;
  if (!Array.isArray(memories?.photos)) {
    showStatus("No pudimos cargar las fotos de esta página.");
    return;
  }

  const viewer = document.querySelector("#image-viewer");
  const viewerImage = document.querySelector("#image-viewer-image");
  const viewerCaption = document.querySelector("#image-viewer-caption");
  const placeFilter = document.querySelector("#photo-place-filter");
  const photoCount = document.querySelector("#photo-count");
  let galleryScrollY = 0;
  const restoreGalleryScroll = () => {
    requestAnimationFrame(() => window.scrollTo(0, galleryScrollY));
  };

  document.querySelector("#image-viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", restoreGalleryScroll);

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });

  const places = [...new Set(memories.photos.map((photo) => photo.placeName?.trim() || "__unassigned__"))]
    .sort((a, b) => a.localeCompare(b, "es"));

  for (const place of places) {
    const option = document.createElement("option");
    option.value = place;
    option.textContent = place === "__unassigned__" ? "Sin lugar asignado" : place;
    placeFilter.append(option);
  }

  function renderFilteredPhotos() {
    const selectedPlace = placeFilter.value;
    const filteredPhotos = memories.photos.filter((photo) => {
      if (selectedPlace === "all") return true;
      const photoPlace = photo.placeName?.trim() || "__unassigned__";
      return photoPlace === selectedPlace;
    });

    const cards = filteredPhotos.map((photo) => {
      const figure = document.createElement("figure");
      figure.className = "photo-card";

      const openButton = document.createElement("button");
      openButton.className = "photo-open";
      openButton.type = "button";
      openButton.setAttribute("aria-label", `Ampliar imagen: ${photo.caption || "Recuerdo compartido"}`);

      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.caption || "Recuerdo compartido";
      image.loading = "lazy";
      openButton.append(image);
      openButton.addEventListener("click", () => {
        galleryScrollY = window.scrollY;
        viewerImage.src = photo.src;
        viewerImage.alt = image.alt;
        viewerCaption.textContent = photo.caption || "Un momento para recordar";
        viewer.showModal();
        restoreGalleryScroll();
      });
      figure.append(openButton);

      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption || "Un momento para recordar";
      figure.append(caption);

      return figure;
    });

    grid.replaceChildren(...cards);
    photoCount.textContent = `${filteredPhotos.length} ${filteredPhotos.length === 1 ? "foto" : "fotos"}`;
    showEmpty("photos-empty", memories.photos.length === 0);
    showEmpty("filter-empty", memories.photos.length > 0 && filteredPhotos.length === 0);
  }

  placeFilter.addEventListener("change", renderFilteredPhotos);
  renderFilteredPhotos();
}

if (!memories) {
  showStatus("No pudimos cargar el contenido de esta página.");
} else if (document.querySelector("#places-grid")) {
  loadPlaces("visited", "places-grid", "places-empty", memories.visitedPlaces);
} else if (document.querySelector("#wishlist-grid")) {
  loadPlaces("wishlist", "wishlist-grid", "wishlist-empty", memories.wishlist);
} else if (document.querySelector("#photos-grid")) {
  loadPhotos();
}
