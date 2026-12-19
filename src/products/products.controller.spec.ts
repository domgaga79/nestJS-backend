import { Test } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

describe('ProductsController', () => {
  it('delegates listing and creation to the service', async () => {
    const input = { name: 'Produto fictício', price: 10, stock: 3 };
    const product = { id: 1, ...input };
    const service = { findAll: jest.fn().mockResolvedValue([product]), create: jest.fn().mockResolvedValue(product) };
    const module = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [{ provide: ProductsService, useValue: service }],
    }).compile();
    const controller = module.get(ProductsController);
    expect(await controller.findAll()).toEqual([product]);
    expect(await controller.create(input)).toEqual(product);
    expect(service.create).toHaveBeenCalledWith(input);
    await module.close();
  });
});
