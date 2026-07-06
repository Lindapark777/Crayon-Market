import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}
  //“결제(주문 생성) 함수” , userId = 현재 로그인한 사용자
  async checkout(userId: number) {
    const cart = await this.prisma.cartItem.findMany({
      //현재 사용자의 장바구니 전체 가져오기
      where: { userId },
      include: { product: { select: { id: true, name: true, price: true } } },
    });
    if (cart.length === 0) {
      //장바구니가 없으면 주문 불가
      throw new BadRequestException(`장바구니가 비어서 주문할 수 없습니다.`);
    }
    //2. transaction 을 감싸서 작업할 준비(“모든 작업을 하나로 묶기”)
    return this.prisma.$transaction(async (tx) => {
      let total = 0;
      // cartitem --> orderitem 을 담을 박스
      const itemData: {
        productId: number;
        quantity: number;
        unitPrice: number;
      }[] = [];
      // cart정보를 하나씩 돌면서 먼가 계산
      for (const item of cart) {
        //1. 재고를 차감한다.  from Product
        const updated = await tx.product.updateMany({
          where: { id: item.productId, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        });
        //2. update = 0  --> 재고가 남지 않아서 못팔아
        if (updated.count === 0) {
          throw new ConflictException(
            `재고가 부족합니다. ${item.product.name}`,
          );
        }
        total += item.product.price * item.quantity;
        //OrderItem 에 담을 준비
        itemData.push({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.product.price,
        });
      } //end of
      //3 create order
      const order = await tx.order.create({
        data: {
          buyerId: userId,
          totalPrice: total,
          items: { create: itemData }, //create OrderItems 자동으로
        },
        include: { items: true }, //주문을 생성한 다음에 주문 상세항목 까지
      });

      //4. 장바구니를 비워야합니다.
      await tx.cartItem.deleteMany({ where: { userId } });
      return order;
    });
  }

  create(createOrderDto: CreateOrderDto) {}

  //findAll() {
  // return `This action returns all orders`;
  //}

  async findAll(userId: number) {
    return this.prisma.order.findMany({
      where: { buyerId: userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  //findOne(id: number) {
  // return `This action returns a #${id} order`;
  //}

  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException(`주문 ${id}를 찾을 수 없습니다.`);
    }

    return order;
  }

  // update(id: number, updateOrderDto: UpdateOrderDto) {
  //  return `This action updates a #${id} order`;
  //}

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException(`주문 ${id}를 찾을 수 없습니다.`);
    }

    return this.prisma.order.update({
      where: { id },
      data: updateOrderDto,
    });
  }

  //remove(id: number) {
  // return `This action removes a #${id} order`;
  //}

  async remove(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException(`주문 ${id}를 찾을 수 없습니다.`);
    }

    return this.prisma.order.delete({
      where: { id },
    });
  }
}
