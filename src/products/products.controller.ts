import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  ParseIntPipe,
  UploadedFile,
  UnsupportedMediaTypeException,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
} from '@nestjs/swagger';
import { type AuthUser, CurrentUser } from 'src/common/current-user.decorator';
import { use } from 'passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { imageUploadOptions } from 'src/common/upload.config';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: ' 짱구 상품 등록' })
  create(
    @Body() createProductDto: CreateProductDto,
    @CurrentUser() user: AuthUser,
  ) {
    console.log('현재 로그인 한 유저 정보:', user);
    return this.productsService.create(createProductDto, user.id);
  }

  //상품 이미지 업로드 기능
  @Post(':id/images')
  @ApiOperation({ summary: '상품 이미지 업로드' })
  @UseGuards(JwtAuthGuard) // 로그인한 사람만 가능
  @ApiBearerAuth() //Swagger에서 JWT 토큰 넣고 테스트 가능하게 해줌
  @ApiConsumes('multipart/form-data') //파일 업로드 방식 사용한다는 의미
  @ApiBody({
    //Swagger에서 파일 업로드 버튼 만들기
    schema: {
      type: 'object',
      properties: { image: { type: 'string', format: 'binary' } },
    },
  })
  @UseInterceptors(FileInterceptor('image', imageUploadOptions))
  addImage(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser() user: AuthUser,
  ) {
    if (!file) throw new UnsupportedMediaTypeException(`올릴 이미지가 없어요`);
    return this.productsService.addImage(id, user, file);
  }

  @Get()
  @ApiOperation({ summary: '짱구 상품 전체 조회' })
  findAll() {
    return this.productsService.findAll();
  }

  //@Get(':id')
  //@ApiOperation({ summary: '짱구 상품 단일 조회' })
  //findOne(@Param('id') id: string) {
  //  return this.productsService.findOne(+id);
  //}

  @Get(':id')
  @ApiOperation({ summary: '짱구 상품 상세 조회' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: '짱구 상품 수정' })
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '짱구 상품 삭제' })
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
