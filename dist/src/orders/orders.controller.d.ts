import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import type { AuthUser } from "../common/current-user.decorator";
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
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
    findAll(user: AuthUser): Promise<({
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
    findOne(id: string): Promise<{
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
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<{
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.OrderStatus;
        totalPrice: number;
        buyerId: number;
    }>;
}
