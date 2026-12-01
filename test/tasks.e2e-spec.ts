import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { randomUUID } from 'crypto';
import { AppModule } from '../src/app.module';
import { afterAll, describe, beforeAll, it, expect } from '@jest/globals'

describe('Tasks (e2e)', () => {
  let app: INestApplication;
  
  beforeAll(async () => { 
  const moduleRef = await Test.createTestingModule({ 
    imports: [AppModule], 
  }).compile(); 
 
  app = moduleRef.createNestApplication(); 
  app.useGlobalPipes( 
    new ValidationPipe({ whitelist: true, transform: true }) 
  ); 
  await app.init(); 
  }); 
 
  afterAll(async () => { 
    await app.close(); 
  }); 

  it('GET /tasks tanpa token menghasilkan 401', async () => { 
  await request(app.getHttpServer()) 
    .get('/tasks') 
    .expect(401); 
  }); 

  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
  it('register lalu GET /tasks mengembalikan array', async () => {
    const res = await request(app.getHttpServer())
      .get('/tasks')
      .set('Authorization', `Bearer $ {accessToken}`)
      .expect(200);
      expect(Array.isArray(res.body)).toBe(true);
  });
});
