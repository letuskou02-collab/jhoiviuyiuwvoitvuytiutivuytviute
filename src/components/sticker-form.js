import React, { useState } from 'react';

const StickerForm = ({ onAddSticker }) => {
    const [stickerName, setStickerName] = useState('');
    const [stickerImage, setStickerImage] = useState(null);

    const handleImageChange = (event) => {
        setStickerImage(event.target.files[0]);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (stickerName && stickerImage) {
            onAddSticker({ name: stickerName, image: stickerImage });
            setStickerName('');
            setStickerImage(null);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="stickerName">ステッカー名:</label>
                <input
                    type="text"
                    id="stickerName"
                    value={stickerName}
                    onChange={(e) => setStickerName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="stickerImage">ステッカー画像:</label>
                <input
                    type="file"
                    id="stickerImage"
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                />
            </div>
            <button type="submit">追加</button>
        </form>
    );
};

export default StickerForm;