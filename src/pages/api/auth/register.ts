import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/firebaseAdmin';
import { registerSchema } from '@/schemas/auth.schema';
import bcrypt from 'bcryptjs';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  try {
    const validatedData = registerSchema.parse(req.body);
    
    // Verificar se usuário já existe
    const userSnapshot = await db.collection('users').where('email', '==', validatedData.email).get();
    if (!userSnapshot.empty) {
      return res.status(400).json({ message: 'E-mail já cadastrado' });
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);
    
    const userRef = await db.collection('users').add({
      name: validatedData.name,
      email: validatedData.email,
      passwordHash: hashedPassword,
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({ id: userRef.id, name: validatedData.name, email: validatedData.email });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
}
