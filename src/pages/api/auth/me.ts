import { NextApiRequest, NextApiResponse } from 'next';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await verifyAuth(req);
  if (!session) return res.status(401).json({ message: 'Not authenticated' });
  return res.status(200).json({ user: session });
}
