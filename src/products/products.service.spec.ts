import { Test } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ProductsService', () => {
  it('uses the Prisma product operations without connecting to a database', async () => {
    const input = { name: 'Produto fictício', price: 20, stock: 5 };
    const product = { id: 1, ...input };
    const prisma = { product: { findMany: jest.fn().mockResolvedValue([product]), create: jest.fn().mockResolvedValue(product) } };
    const module = await Test.createTestingModule({
      providers: [ProductsService, { provide: PrismaService, useValue: prisma }],
    }).compile();
    const service = module.get(ProductsService);
    expect(await service.findAll()).toEqual([product]);
    expect(await service.create(input)).toEqual(product);
    expect(prisma.product.create).toHaveBeenCalledWith({ data: input });
    await module.close();
  });
});
