import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/firebaseAdmin';
import { loginSchema } from '@/schemas/auth.schema';
import { encrypt } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  try {
    const { email, password } = loginSchema.parse(req.body);

    const userSnapshot = await db.collection('users').where('email', '==', email).limit(1).get();
    if (userSnapshot.empty) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const userDoc = userSnapshot.docs[0];
    const userData = userDoc.data();

    const isValid = await bcrypt.compare(password, userData.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const sessionData = { 
      id: userDoc.id, 
      name: userData.name, 
      email: userData.email 
    };
    
    const token = await encrypt(sessionData);

    // Set cookie
    res.setHeader('Set-Cookie', `session=${token}; HttpOnly; Path=/; Max-Age=7200; SameSite=Lax`);

    return res.status(200).json({ user: sessionData });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
}
