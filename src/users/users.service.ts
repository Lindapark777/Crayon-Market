import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Role } from '@prisma/client';

//화원가입,중복확인
@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const exists = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });
    if (exists) throw new ConflictException(`이미 가입된 이메일 입니다.`);
    return this.prisma.user.create({ data: createUserDto });
  }
  //회원 조회
  findAll() {
    return this.prisma.user.findMany({
      orderBy: { id: 'asc' },
    });
  }
  //회원 상세 조회
  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user)
      throw new NotFoundException(`사용자 아이디 ${id} 찾을 수 없습니다.`);
    return user;
  }
  //회원 수정
  async update(id: number, updateUserDto: UpdateUserDto) {
    this.findOne(id);
    if (updateUserDto.email !== undefined) {
      const exists = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });
      if (exists && exists.id !== id) {
        throw new ConflictException(
          `${updateUserDto.email}이미 있는 분류 입니다.`,
        );
      }
    }
    return this.prisma.user.update({ where: { id }, data: updateUserDto });
  }

  async remove(id: number) {
    await this.findOne(id);
    const deleted = await this.prisma.user.delete({ where: { id } });
    return { deleted: deleted };
  }

  //회원가입 시 사용 목적
  async createUser(data: {
    email: string;
    name: string;
    password: string;
    role: Role;
  }) {
    return this.prisma.user.create({ data });
  }
  //로그인시 사용 목적
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
