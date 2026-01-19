export interface ProductDTO {
    id: number;
    name: string;
    description: string;
    price: number;
}

export interface AddToCartDTO {
    productId: number;
    quantity: number;
}

export interface UserDTO {
    userId: number;
    username: string;
    role: string;
}