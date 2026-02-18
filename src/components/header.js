import React from 'react';

const Header = () => {
    return (
        <header>
            <h1>国道ステッカー取得記録アプリ</h1>
            <nav>
                <ul>
                    <li><a href="#sticker-list">ステッカーリスト</a></li>
                    <li><a href="#sticker-form">新しいステッカーを追加</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;