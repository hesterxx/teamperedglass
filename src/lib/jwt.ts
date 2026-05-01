import jwt, { SignOptions } from "jsonwebtoken";
import { Role } from "@/generated/prisma/enums";
import { ENV } from "@/config/env";

export interface JwtPayload {
  sub: string;
  role: Role;
  type: "access" | "refresh";
  iat?: number;
  exp?: number;
}

export const TokenExpiry = {
  ACCESS_TOKEN_EXPIRES: "15m",
  REFRESH_TOKEN_EXPIRES: "7d",
} as const;

type ExpiryValue = (typeof TokenExpiry)[keyof typeof TokenExpiry];

const buildPayload = (userId: string, role: Role, type: "access" | "refresh"): Omit<JwtPayload, "iat" | "exp"> => ({
  sub: userId,
  role,
  type,
});

export function signAccessToken(userId: string, role: Role, expiresIn: ExpiryValue = TokenExpiry.ACCESS_TOKEN_EXPIRES) {
  return jwt.sign(buildPayload(userId, role, "access"), ENV.JWT_SECRET, { expiresIn } as SignOptions);
}

export function signRefreshToken(userId: string, role: Role, expiresIn: ExpiryValue = TokenExpiry.REFRESH_TOKEN_EXPIRES) {
  return jwt.sign(buildPayload(userId, role, "refresh"), ENV.JWT_SECRET, { expiresIn } as SignOptions);
}

function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, ENV.JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

export function verifyAccessToken(token: string): JwtPayload | null {
  const payload = verifyToken(token);
  return payload?.type === "access" ? payload : null;
}

export function verifyRefreshToken(token: string): JwtPayload | null {
  const payload = verifyToken(token);
  return payload?.type === "refresh" ? payload : null;
}

export function toMilliseconds(duration: string): number {
  const match = duration.trim().match(/^(\d+)([smhd])$/i);
  if (!match) return 0;

  const value = Number(match[1]);
  const unit = match[2].toLowerCase();

  switch (unit) {
    case "s":
      return value * 1000;
    case "m":
      return value * 60 * 1000;
    case "h":
      return value * 60 * 60 * 1000;
    case "d":
      return value * 24 * 60 * 60 * 1000;
    default:
      return 0;
  }
}
