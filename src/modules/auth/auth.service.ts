import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import httpStatus from 'http-status';
import db from '../../database/db';
import { ILoginPayload, ILoginResponse } from './auth.interface';
import AppError from '../../utils/AppError';
import { config } from '../../config/config';

const login = async (payload: ILoginPayload): Promise<ILoginResponse> => {
  const { email, password } = payload;

  // Find user by email
  const user = await db('hr_users').where({ email }).first();

  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, 'Invalid credentials');
  }

  // Check password
  const isPasswordMatch = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordMatch) {
    throw new AppError(httpStatus.UNAUTHORIZED, 'Invalid credentials');
  }

  // Generate tokens
  const accessToken = jwt.sign(
    { userId: user.id, email: user.email, name: user.name },
    config.jwt.secret,
    { expiresIn: config.jwt.accessExpiresIn }
  );

  const refreshToken = jwt.sign(
    { userId: user.id, email: user.email, name: user.name },
    config.jwt.refreshSecret,
    { expiresIn: config.jwt.refreshExpiresIn }
  );

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    accessToken,
    refreshToken,
  };
};

export const AuthService = { login };
