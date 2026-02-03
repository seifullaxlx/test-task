export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export interface CartItem {
    id: number;
    product: Product;
    product_id: number;
    quantity: number;
}

export interface Cart {
    id: string;
    items: CartItem[];
    total_price: number;
    total_items: number;
}
