import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

describe('Sweet Shop API (e2e)', () => {
  let app: INestApplication;
  const prisma = new PrismaClient();

  async function resetDb() {
    await prisma.sweet.deleteMany();
    await prisma.user.deleteMany();
  }

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    await resetDb();
  });

  it('requires auth for sweets endpoints', async () => {
    await request(app.getHttpServer()).get('/api/sweets').expect(401);
  });

  it('register/login and manage sweets (including admin-only actions)', async () => {
    const http = app.getHttpServer();

    // register normal user
    const registerRes = await request(http)
      .post('/api/auth/register')
      .send({ email: 'user@example.com', password: 'password123' })
      .expect(201);

    const userToken = registerRes.body.accessToken as string;

    // create sweet (protected)
    const createdSweet = await request(http)
      .post('/api/sweets')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: 'Gummy Bears',
        category: 'Candy',
        priceCents: 199,
        quantity: 2,
      })
      .expect(201);

    const sweetId = createdSweet.body.id as string;

    // purchase decreases quantity
    const purchased = await request(http)
      .post(`/api/sweets/${sweetId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ amount: 1 })
      .expect(201);

    expect(purchased.body.quantity).toBe(1);

    // search
    const searchRes = await request(http)
      .get('/api/sweets/search?name=gummy')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);

    expect(searchRes.body).toHaveLength(1);

    // non-admin cannot delete
    await request(http)
      .delete(`/api/sweets/${sweetId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    // create admin directly in DB and login
    await prisma.user.create({
      data: {
        email: 'admin@example.com',
        passwordHash: await bcrypt.hash('password123', 10),
        role: Role.ADMIN,
      },
    });

    const adminLogin = await request(http)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'password123' })
      .expect(201);

    const adminToken = adminLogin.body.accessToken as string;

    // admin restock
    const restocked = await request(http)
      .post(`/api/sweets/${sweetId}/restock`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ amount: 5 })
      .expect(201);

    expect(restocked.body.quantity).toBe(6);

    // admin delete
    await request(http)
      .delete(`/api/sweets/${sweetId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });
});
      .expect(200)
      .expect('Hello World!');
  });
});
