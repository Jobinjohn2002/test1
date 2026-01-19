import { AddToCartDTO, ProductDTO } from './Sample.dto';
import { getRepository } from 'typeorm';
import { Product } from './entities/Product';
import { Cart } from './entities/Cart';

export class SampleService {

    public async getProducts(): Promise<ProductDTO[]> {
        try {
            const productRepository = getRepository(Product);
            const products = await productRepository.find();
            return products;
        } catch (error: any) {
            console.error('Error fetching products:', error);
            throw new Error('Failed to fetch products from the database.');
        }
    }

    public async addToCart(userId: number, addToCartDto: AddToCartDTO): Promise<void> {
        try {
            const cartRepository = getRepository(Cart);
            const productRepository = getRepository(Product);

            const product = await productRepository.findOne({ where: { id: addToCartDto.productId } });

            if (!product) {
                throw new Error('Product not found');
            }

            const cartItem = cartRepository.create({
                userId: userId,
                productId: addToCartDto.productId,
                quantity: addToCartDto.quantity
            });

            await cartRepository.save(cartItem);
        } catch (error: any) {
            console.error('Error adding to cart:', error);
            throw new Error('Failed to add to cart in the database.');
        }
    }
}