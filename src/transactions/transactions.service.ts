import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto, UpdateTransactionDto } from './dto';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.transaction.findMany({
      include: { account: true, category: true },
    });
  }

  async findOne(id: number) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id: Number(id) },
      include: { account: true, category: true },
    });

    if (!transaction) {
      throw new NotFoundException(`Transaction with id ${id} not found`);
    }

    return transaction;
  }

  create(createTransactionDto: CreateTransactionDto) {
    return this.prisma.transaction.create({
      data: {
        accountId: createTransactionDto.account_id,
        categoryId: createTransactionDto.category_id,
        type: createTransactionDto.type,
        amount: createTransactionDto.amount,
        description: createTransactionDto.description,
        transactionDate: new Date(createTransactionDto.transaction_date),
      },
      include: { account: true, category: true },
    });
  }

  async update(id: number, updateTransactionDto: UpdateTransactionDto) {
    return this.prisma.transaction.update({
      where: { id: Number(id) },
      data: {
        ...updateTransactionDto,
        accountId: updateTransactionDto.account_id,
        categoryId: updateTransactionDto.category_id,
        transactionDate: updateTransactionDto.transaction_date
          ? new Date(updateTransactionDto.transaction_date)
          : undefined,
      },
      include: { account: true, category: true },
    });
  }

  async remove(id: number) {
    await this.prisma.transaction.delete({ where: { id: Number(id) } });
    return { message: `Transaction with id ${id} deleted` };
  }
}
