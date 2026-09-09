import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto, UpdateAccountDto } from './dto';

@Injectable()
export class AccountsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.account.findMany({
      include: { user: true },
    });
  }

  async findOne(id: number) {
    const account = await this.prisma.account.findUnique({
      where: { id: Number(id) },
      include: { user: true },
    });

    if (!account) {
      throw new NotFoundException(`Account with id ${id} not found`);
    }

    return account;
  }

  create(createAccountDto: CreateAccountDto) {
    return this.prisma.account.create({
      data: {
        userId: createAccountDto.user_id,
        name: createAccountDto.name,
        type: createAccountDto.type,
        balance: createAccountDto.balance,
      },
    });
  }

  async update(id: number, updateAccountDto: UpdateAccountDto) {
    return this.prisma.account.update({
      where: { id: Number(id) },
      data: {
        ...updateAccountDto,
        userId: updateAccountDto.user_id,
      },
    });
  }

  async remove(id: number) {
    await this.prisma.account.delete({ where: { id: Number(id) } });
    return { message: `Account with id ${id} deleted` };
  }
}
