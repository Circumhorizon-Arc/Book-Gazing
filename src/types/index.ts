export interface Book {
    id: string;
    title: string;
    author: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    summary: string;
    reviews: number;
    isNew?: boolean;
}

export interface CartItem extends Book {
    quantity: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
}
