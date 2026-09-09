import { BadRequestException, UnauthorizedException } from '@nestjs/common';

jest.mock('@nestjs/jwt', () => ({
  JwtService: class {
    sign(payload: unknown) {
      return 'jwt-token';
    }
  },
}));

import { AuthService } from './auth.service';

describe('AuthService', () => {
  const prismaMock = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const jwtServiceMock = {
    sign: jest.fn().mockReturnValue('jwt-token'),
  };

  const authService = new AuthService(prismaMock as any, jwtServiceMock as any);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('registers a user and omits the password from the response', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockResolvedValue({
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
      role: 'user',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      password: 'hashed-password',
    });

    const result = await authService.register({
      name: 'Alice',
      email: 'alice@example.com',
      password: 'secret123',
    });

    expect(result).toMatchObject({
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
      role: 'user',
    });
    expect(result.password).toBeUndefined();
    expect(prismaMock.user.create).toHaveBeenCalled();
  });

  it('rejects duplicate email registration', async () => {
    prismaMock.user.findUnique.mockResolvedValue({ id: 2, email: 'alice@example.com' });

    await expect(
      authService.register({
        name: 'Alice',
        email: 'alice@example.com',
        password: 'secret123',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('logs in an existing user and returns a JWT', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
      role: 'user',
      password: '$2a$10$abcdefghijklmnopqrstuv',
    });

    const result = await authService.login({
      email: 'alice@example.com',
      password: 'secret123',
    });

    expect(jwtServiceMock.sign).toHaveBeenCalledWith({
      sub: 1,
      email: 'alice@example.com',
      role: 'user',
    });
    expect(result).toMatchObject({
      access_token: 'jwt-token',
      user: {
        id: 1,
        email: 'alice@example.com',
        role: 'user',
      },
    });
    expect(result.user.password).toBeUndefined();
  });

  it('rejects invalid credentials', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'alice@example.com',
      role: 'user',
      password: '$2a$10$abcdefghijklmnopqrstuv',
    });

    await expect(
      authService.login({
        email: 'alice@example.com',
        password: 'wrongpass',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
