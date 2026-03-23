import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import { User } from "@/lib/models/User";

export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "you@agency.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please enter both an email and a password.");
        }

        await dbConnect();
        const user: any = await User.findOne({ email: credentials.email }).lean();

        if (!user || (!user.password && user.name)) {
          // Edge Case: They registered via Google OAuth but tried to bypass it using standard passwords
          throw new Error("Please sign in with Google for this account.");
        }

        const passwordsMatch = await bcrypt.compare(credentials.password, user.password);

        if (!passwordsMatch) {
          throw new Error("Incorrect password provided. Please try again.");
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role, 
        };
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    // The explicit Google SignIn Intersection Callback Database Sync
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        await dbConnect();
        
        const existingUser = await User.findOne({ email: user.email }).lean();
        
        if (!existingUser) {
           // Auto-generate the MongoDB Entity strictly locking the Employee role natively
           const dummyPassword = await bcrypt.hash(Math.random().toString(36).slice(-8), 12);
           const newUser = await User.create({
              name: user.name,
              email: user.email,
              avatar: user.image,
              role: 'EMPLOYEE',
              password: dummyPassword 
           });
           
           // Bind MongoDB ID and Role to the NextAuth user object for the upcoming JWT pipeline
           user.id = newUser._id.toString();
           (user as any).role = newUser.role;
        } else {
           // Bind existing variables natively so Google accounts maintain structural RBAC configurations natively
           user.id = (existingUser as any)._id.toString();
           (user as any).role = (existingUser as any).role;
        }
      }
      return true; // Allow login to proceed natively
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role; 
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role; 
      }
      return session;
    }
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
