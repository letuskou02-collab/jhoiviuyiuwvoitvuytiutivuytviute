import React from 'react';

const StickerList = ({ stickers }) => {
    return (
        <div className="sticker-list">
            <h2>取得したステッカーのリスト</h2>
            <ul>
                {stickers.map((sticker, index) => (
                    <li key={index}>
                        <img src={sticker.imageUrl} alt={sticker.description} />
                        <p>{sticker.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StickerList;