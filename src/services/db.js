import Dexie from 'dexie';

const db = new Dexie('NationalRoadStickerDB');

db.version(1).stores({
    stickers: '++id, name, imageUrl, date'
});

export const addSticker = async (sticker) => {
    return await db.stickers.add(sticker);
};

export const getStickers = async () => {
    return await db.stickers.toArray();
};

export const deleteSticker = async (id) => {
    return await db.stickers.delete(id);
};