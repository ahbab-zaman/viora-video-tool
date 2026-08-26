import { auth } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function getAuthSession() {
  return auth();
}

export async function getCurrentUser() {
  const session = await auth();
  if (!session?.user) return null;

  if (session.user.id) {
    const userById = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    if (userById) return userById;
  }

  if (session.user.email) {
    const userByEmail = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    if (userByEmail) return userByEmail;

    // Create user in DB if missing
    try {
      const newUser = await prisma.user.create({
        data: {
          id: session.user.id || undefined,
          email: session.user.email,
          name: session.user.name || null,
          image: session.user.image || null,
        },
      });
      return newUser;
    } catch (e) {
      console.error("[auth/getCurrentUser] Failed to create user:", e);
      return await prisma.user.findUnique({
        where: { email: session.user.email },
      });
    }
  }

  return session.user;
}
