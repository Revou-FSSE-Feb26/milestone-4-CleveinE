import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  create(createUserDto: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        name: createUserDto.name,
        email: createUserDto.email,
        password: createUserDto.password,
        role: createUserDto.role ?? 'user',
      },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const result = await this.prisma.user.update({
      where: { id: Number(id) },
      data: updateUserDto,
    });

    return result;
  }

  async remove(id: number) {
    await this.prisma.user.delete({ where: { id: Number(id) } });
    return { message: `User with id ${id} deleted` };
  }
}
