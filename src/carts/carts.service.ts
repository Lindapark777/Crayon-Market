import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CartsService {
  constructor(private readonly prisma: PrismaService) {}
  // 장바구니에 아이템 담기
  // 같은 상품을 담으면 새 로운 로우를 추가 하지 않고 수량만 업데이트1)
  // 상품이 없으면 새로운 로우를 추가 한다.

  async create(createCartDto: CreateCartDto, userId: number) {
    const product = await this.prisma.product.findUnique({
      where: { id: createCartDto.productId },
    });
    if (!product)
      throw new NotFoundException(`상품 ${createCartDto.productId}이 없어요`);
    return this.prisma.cartItem.upsert({
      where: {
        userId_productId: {
          userId: userId,
          productId: createCartDto.productId,
        },
      },
      update: { quantity: { increment: createCartDto.quantity } },
      //update cartitem set quantity = quantity +1 where userId=? and productId =?
      create: {
        userId,
        productId: createCartDto.productId,
        quantity: createCartDto.quantity,
      },
      //insert into cartItem(userId, productId, quantity) valuse(?,?,?)
    });
  }

  //findAll() {
  // return `This action returns all carts`;
  //}

  async findAll(userId: number) {
    return this.prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
    });
  }

  //findOne(id: number) {
  // return `This action returns a #${id} cart`;
  // }

  async findOne(id: number) {
    const cart = await this.prisma.cartItem.findUnique({
      where: { id },
      include: {
        product: true,
      },
    });

    if (!cart) {
      throw new NotFoundException(`장바구니 ${id}가 없습니다.`);
    }

    return cart;
  }

  //update(id: number, updateCartDto: UpdateCartDto) {
  // return `This action updates a #${id} cart`;
  //}
  async update(id: number, updateCartDto: UpdateCartDto) {
    const cart = await this.prisma.cartItem.findUnique({
      where: { id },
    });

    if (!cart) {
      throw new NotFoundException(`장바구니 ${id}가 없습니다.`);
    }

    return this.prisma.cartItem.update({
      where: { id },
      data: {
        quantity: updateCartDto.quantity,
      },
    });
  }

  //remove(id: number) {
  // return `This action removes a #${id} cart`;
  //}

  async remove(id: number) {
    return this.prisma.cartItem.delete({
      where: { id },
    });
  }
}
