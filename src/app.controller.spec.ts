import { Test } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  it('returns the current health response', async () => {
    const module = await Test.createTestingModule({ controllers: [AppController] }).compile();
    expect(module.get(AppController).teste()).toEqual({ ok: true });
    await module.close();
  });
});
