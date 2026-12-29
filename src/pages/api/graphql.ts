import { createSchema, createYoga } from 'graphql-yoga';
import type { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/firebaseAdmin'; // ajuste para '../../lib/firebaseAdmin' se não usar alias @

export const config = {
  api: {
    bodyParser: false,
  },
};

const typeDefs = /* GraphQL */ `
  type Comment {
    id: ID!
    postSlug: String!
    userName: String!
    content: String!
    createdAt: String!
  }

  type Query {
    comments(postSlug: String!): [Comment!]!
  }

  type Mutation {
    addComment(postSlug: String!, userName: String!, content: String!): Comment!
  }
`;

const resolvers = {
  Query: {
    comments: async (_: unknown, { postSlug }: { postSlug: string }) => {
      const snapshot = await db
        .collection('comments')
        .where('postSlug', '==', postSlug)
        .get();

      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Array<{
        id: string;
        postSlug: string;
        userName: string;
        content: string;
        createdAt: string;
      }>;

      return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
  },
  Mutation: {
    addComment: async (
      _: unknown,
      { postSlug, userName, content }: { postSlug: string; userName: string; content: string }
    ) => {
      const newComment = {
        postSlug,
        userName: userName.trim() || 'Visitante',
        content: content.trim(),
        createdAt: new Date().toISOString(),
      };

      const docRef = await db.collection('comments').add(newComment);

      return {
        id: docRef.id,
        ...newComment,
      };
    },
  },
};

export default createYoga<{
  req: NextApiRequest;
  res: NextApiResponse;
}>({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
  graphqlEndpoint: '/api/graphql',
});