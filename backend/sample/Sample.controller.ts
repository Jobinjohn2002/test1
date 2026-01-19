import { Request, Response } from 'express';
import { SampleService } from './Sample.service';
import { AddToCartDTO } from './Sample.dto';
import { authenticateToken } from './middleware/auth';

export class SampleController {
    private sampleService: SampleService;

    constructor(sampleService: SampleService) {
        this.sampleService = sampleService;
    }

    public initializeRoutes(app: any): void {
        app.get('/api/sample/products', authenticateToken, this.getProducts.bind(this));
        app.post('/api/sample/cart/add', authenticateToken, this.addToCart.bind(this));
    }

    public async getProducts(req: Request, res: Response): Promise<void> {
        try {
            const products = await this.sampleService.getProducts();
            res.status(200).json(products);
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Failed to retrieve products', error: error.message });
        }
    }

    public async addToCart(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.user.userId;
            const addToCartDto: AddToCartDTO = req.body;
            await this.sampleService.addToCart(userId, addToCartDto);
            res.status(201).json({ message: 'Product added to cart successfully' });
        } catch (error: any) {
            console.error(error);
            res.status(500).json({ message: 'Failed to add product to cart', error: error.message });
        }
    }
}