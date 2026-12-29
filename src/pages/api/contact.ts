import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/firebaseAdmin';
import { contactSchema } from '@/schemas/contact.schema';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  try {
    const validatedData = contactSchema.parse(req.body);
    
    await db.collection('contacts').add({
      ...validatedData,
      createdAt: new Date().toISOString(),
    });

    return res.status(200).json({ message: 'Mensagem enviada com sucesso!' });
  } catch (error: any) {
    return res.status(400).json({ message: error.message });
  }
}
