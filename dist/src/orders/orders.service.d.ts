import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from "../prisma/prisma.service";
export declare class OrdersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    checkout(userId: number): Promise<{
        items: {
            id: number;
            productId: number;
            quantity: number;
            unitPrice: number;
            orderId: number;
        }[];
    } & {
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    }>;
    create(createOrderDto: CreateOrderDto): void;
    findAll(userId: number): Promise<({
        items: ({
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
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    })[]>;
    findOne(id: number): Promise<{
        items: ({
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
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    }>;
    update(id: number, updateOrderDto: UpdateOrderDto): Promise<{
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    }>;
}
