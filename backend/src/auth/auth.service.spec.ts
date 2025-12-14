import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

describe('AuthService', () => {
  const prisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  } as any;

  const jwt = {
    signAsync: jest.fn(),
  } as any;

  let service: AuthService;

  beforeEach(() => {
    jest.resetAllMocks();
    service = new AuthService(prisma, jwt);
  });

  it('register: creates user and returns access token', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    (bcrypt.hash as any).mockResolvedValue('hash');
    prisma.user.create.mockResolvedValue({
      id: 'u1',
      email: 'a@example.com',
      role: Role.USER,
      createdAt: new Date('2025-01-01T00:00:00Z'),
    });
    jwt.signAsync.mockResolvedValue('token');

    const res = await service.register('a@example.com', 'password123');

    expect(res.user).toMatchObject({ email: 'a@example.com', role: Role.USER });
    expect(res.accessToken).toBe('token');
  });

  it('register: rejects duplicate email', async () => {
    prisma.user.findUnique.mockResolvedValue({ id: 'u1' });

    await expect(service.register('a@example.com', 'password123')).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('login: returns token for valid credentials', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'u1',
      email: 'a@example.com',
      role: Role.USER,
      passwordHash: 'hash',
    });
    (bcrypt.compare as any).mockResolvedValue(true);
    jwt.signAsync.mockResolvedValue('token');

    const res = await service.login('a@example.com', 'password123');

    expect(res.user).toEqual({ id: 'u1', email: 'a@example.com', role: Role.USER });
    expect(res.accessToken).toBe('token');
  });

  it('login: rejects invalid email', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.login('a@example.com', 'password123')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('login: rejects invalid password', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'u1',
      email: 'a@example.com',
      role: Role.USER,
      passwordHash: 'hash',
    });
    (bcrypt.compare as any).mockResolvedValue(false);

    await expect(service.login('a@example.com', 'wrongpass')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
