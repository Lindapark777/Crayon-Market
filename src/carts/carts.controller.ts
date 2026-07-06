import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CartsService } from './carts.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';
import { type AuthUser, CurrentUser } from 'src/common/current-user.decorator';

@ApiTags('carts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Post()
  @ApiOperation({ summary: '장바구니에 상품 추가' })
  create(
    @Body() createCartDto: CreateCartDto,
    @CurrentUser('id') userId: number,
  ) {
    return this.cartsService.create(createCartDto, userId);
  }

  //@Get()
  //@ApiOperation({ summary: '내 장바구니 전체 조회' })
  //findAll() {
  //  return this.cartsService.findAll();
  //}

  @Get()
  @ApiOperation({ summary: '내 장바구니 전체 조회' })
  @UseGuards(JwtAuthGuard)
  findAll(@CurrentUser() user: AuthUser) {
    return this.cartsService.findAll(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: '장바구니 상세 조회' })
  findOne(@Param('id') id: string) {
    return this.cartsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: '장바구니 수량 수정' })
  update(@Param('id') id: string, @Body() updateCartDto: UpdateCartDto) {
    return this.cartsService.update(+id, updateCartDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '장바구니 상품 삭제' })
  remove(@Param('id') id: string) {
    return this.cartsService.remove(+id);
  }
}
