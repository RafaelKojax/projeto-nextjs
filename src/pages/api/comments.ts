import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/firebaseAdmin';
import { commentSchema } from '@/schemas/comment.schema';
import { verifyAuth } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { postSlug } = req.query;
    if (!postSlug) return res.status(400).json({ message: 'postSlug is required' });

    const snapshot = await db.collection('comments')
      .where('postSlug', '==', postSlug)
      .orderBy('createdAt', 'desc')
      .get();
    
    const comments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return res.status(200).json(comments);
  }

  if (req.method === 'POST') {
    const session = await verifyAuth(req);
    if (!session) return res.status(401).json({ message: 'Unauthorized' });

    try {
      const { content, postSlug } = commentSchema.parse(req.body);
      
      const commentRef = await db.collection('comments').add({
        content,
        postSlug,
        userId: session.id,
        userName: session.name,
        createdAt: new Date().toISOString(),
      });

      return res.status(201).json({ id: commentRef.id, content, userName: session.name });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
