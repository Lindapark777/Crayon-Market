import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from "../prisma/prisma.service";
import { AuthUser } from "../common/current-user.decorator";
export declare class ProductsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createProductDto: CreateProductDto, sellerId: number): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        stock: number;
        sellerId: number;
    }>;
    findAll(): Promise<({
        categories: {
            id: number;
            name: string;
        }[];
        seller: {
            id: number;
            name: string;
        };
    } & {
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        stock: number;
        sellerId: number;
    })[]>;
    findOne(id: number): Promise<{
        categories: {
            id: number;
            name: string;
        }[];
        seller: {
            id: number;
            name: string;
        };
    } & {
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        stock: number;
        sellerId: number;
    }>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        stock: number;
        sellerId: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        stock: number;
        sellerId: number;
    }>;
    addImage(productId: number, user: AuthUser, file: Express.Multer.File): Promise<{
        id: number;
        url: string;
    }>;
}
