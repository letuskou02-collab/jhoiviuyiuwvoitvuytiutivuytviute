export interface Sticker {
    id: string;
    name: string;
    imageUrl: string;
    dateObtained: Date;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface AppState {
    stickers: Sticker[];
    user: User | null;
}