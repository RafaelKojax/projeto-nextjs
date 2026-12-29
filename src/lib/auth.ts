import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-secret-for-dev-only'
);

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(secret);
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, secret, {
    algorithms: ['HS256'],
  });
  return payload;
}

export async function getSession(req: NextRequest) {
  const session = req.cookies.get('session')?.value;
  if (!session) return null;
  return await decrypt(session);
}

// Helper para API Routes (Pages Router utiliza req: NextApiRequest)
export async function verifyAuth(req: any) {
  const token = req.cookies.session;
  if (!token) return null;
  try {
    return await decrypt(token);
  } catch (err) {
    return null;
  }
}
