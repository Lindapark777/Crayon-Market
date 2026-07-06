import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() //글로벌로 쓸께
@Module({
  providers: [PrismaService],
  exports: [PrismaService], //서비스 익스포트 해줄께
})
export class PrismaModule {}
