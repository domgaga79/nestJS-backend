import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { OrdersService } from './orders.service';
import { PrismaService } from '../prisma/prisma.service';

describe('OrdersService (transaction mock)', () => {
  const input = { customerId: 1, userId: 1, items: [{ productId: 2, quantity: 3 }] };

  async function fixture(stock: number) {
    const tx = {
      product: {
        findMany: jest.fn().mockResolvedValue([{ id: 2, name: 'Produto fictício', price: 12, stock }]),
        update: jest.fn().mockResolvedValue({}),
      },
      order: { create: jest.fn().mockResolvedValue({ id: 1, total: 36 }) },
    };
    const prisma = { $transaction: jest.fn(async (callback: (client: typeof tx) => Promise<unknown>) => callback(tx)) };
    const module = await Test.createTestingModule({
      providers: [OrdersService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    return { module, service: module.get(OrdersService), tx };
  }

  it('calculates the total and requests the stock decrement', async () => {
    const { module, service, tx } = await fixture(5);
    expect(await service.createOrder(input)).toEqual({ id: 1, total: 36 });
    expect(tx.order.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ total: 36, items: { create: [{ quantity: 3, price: 12, productId: 2 }] } }),
    }));
    expect(tx.product.update).toHaveBeenCalledWith({ where: { id: 2 }, data: { stock: { decrement: 3 } } });
    await module.close();
  });

  it('rejects insufficient stock before writing the order', async () => {
    const { module, service, tx } = await fixture(2);
    await expect(service.createOrder(input)).rejects.toBeInstanceOf(BadRequestException);
    expect(tx.order.create).not.toHaveBeenCalled();
    expect(tx.product.update).not.toHaveBeenCalled();
    await module.close();
  });
});
