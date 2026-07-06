import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { PrismaService } from "../prisma/prisma.service";
export declare class CartsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createCartDto: CreateCartDto, userId: number): Promise<{
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
    findAll(userId: number): Promise<({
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
    findOne(id: number): Promise<{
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
    update(id: number, updateCartDto: UpdateCartDto): Promise<{
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        productId: number;
        userId: number;
        quantity: number;
    }>;
}
