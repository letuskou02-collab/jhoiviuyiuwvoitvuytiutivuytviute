const header = require('./components/header');
const StickerList = require('./components/sticker-list');
const StickerForm = require('./components/sticker-form');

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');

    // Render header
    const headerComponent = header();
    app.appendChild(headerComponent);

    // Render sticker form
    const stickerForm = StickerForm();
    app.appendChild(stickerForm);

    // Render sticker list
    const stickerList = StickerList();
    app.appendChild(stickerList);
});