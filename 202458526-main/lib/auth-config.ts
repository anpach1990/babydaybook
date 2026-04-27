import CredentialsProvider from "next-auth/providers/credentials";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }

        // TODO(real-auth): replace this private-beta credentials stub with a real user lookup
        // backed by Prisma/PostgreSQL. Never trust a client-provided user id. Always verify the
        // authenticated session user on the server and filter database records by that user id.
        return {
          id: `demo-${credentials.email.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          email: credentials.email,
          name: credentials.email.split("@")[0]
        };
      }
    })
  ],
  pages: {
    signIn: "/login"
  },
  secret: process.env.NEXTAUTH_SECRET ?? "babybrief-private-beta-secret"
};

