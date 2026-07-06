"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createUserDto) {
        const exists = await this.prisma.user.findUnique({
            where: { email: createUserDto.email },
        });
        if (exists)
            throw new common_1.ConflictException(`이미 가입된 이메일 입니다.`);
        return this.prisma.user.create({ data: createUserDto });
    }
    findAll() {
        return this.prisma.user.findMany({
            orderBy: { id: 'asc' },
        });
    }
    async findOne(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });
        if (!user)
            throw new common_1.NotFoundException(`사용자 아이디 ${id} 찾을 수 없습니다.`);
        return user;
    }
    async update(id, updateUserDto) {
        this.findOne(id);
        if (updateUserDto.email !== undefined) {
            const exists = await this.prisma.user.findUnique({
                where: { email: updateUserDto.email },
            });
            if (exists && exists.id !== id) {
                throw new common_1.ConflictException(`${updateUserDto.email}이미 있는 분류 입니다.`);
            }
        }
        return this.prisma.user.update({ where: { id }, data: updateUserDto });
    }
    async remove(id) {
        await this.findOne(id);
        const deleted = await this.prisma.user.delete({ where: { id } });
        return { deleted: deleted };
    }
    async createUser(data) {
        return this.prisma.user.create({ data });
    }
    async findByEmail(email) {
        return this.prisma.user.findUnique({ where: { email } });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map