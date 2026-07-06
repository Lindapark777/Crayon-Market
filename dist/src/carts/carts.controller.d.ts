import { CartsService } from './carts.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { type AuthUser } from "../common/current-user.decorator";
export declare class CartsController {
    private readonly cartsService;
    constructor(cartsService: CartsService);
    create(createCartDto: CreateCartDto, userId: number): Promise<{
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
    findAll(user: AuthUser): Promise<({
        product: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            price: number;
            stock: number;
            sellerId: number;
        };
    } & {
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    })[]>;
    findOne(id: string): Promise<{
        product: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            price: number;
            stock: number;
            sellerId: number;
        };
    } & {
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
    update(id: string, updateCartDto: UpdateCartDto): Promise<{
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
}
