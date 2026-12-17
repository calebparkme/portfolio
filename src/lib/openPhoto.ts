// The hero and the gallery are separate components; the hero asks the gallery
// to open a photo in its lightbox with this window event.
export const OPEN_PHOTO_EVENT = "open-gallery-photo";

export function requestOpenPhoto(src: string) {
  window.dispatchEvent(new CustomEvent<string>(OPEN_PHOTO_EVENT, { detail: src }));
}
