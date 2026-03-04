import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@repo/db/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const authOptions = {
  adapter: PrismaAdapter(prisma),

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.JWT_SECRET,

  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),

    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.password) return null;

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValid) return null;

        return user;
      },
    }),
  ],

  callbacks: {
    // async jwt({ token, user }) {
    //   if (user) {
    //     token.id = user.id;

    //     token.backendToken = jwt.sign(
    //       { id: user.id },
    //       process.env.JWT_SECRET!,
    //       { expiresIn: "1h" }
    //     );
    //   }

    //   return token;
    // },

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }

      const shouldRefresh =
        !token.backendToken ||
        (() => {
          try {
            jwt.verify(token.backendToken as string, process.env.JWT_SECRET!);
            return false;
          } catch {
            return true;
          }
        })();

      if (shouldRefresh) {
        token.backendToken = jwt.sign(
          { id: token.id },
          process.env.JWT_SECRET!,
          { expiresIn: "1h" }
        );
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
      }

      // Attach backend token to session
      (session as any).backendToken = token.backendToken;

      return session;
    },

  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };