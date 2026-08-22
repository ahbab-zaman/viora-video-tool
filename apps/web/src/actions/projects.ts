"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function createProject(name: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const project = await prisma.project.create({
      data: { name, userId: user.id },
    });

    revalidatePath("/projects");
    return { success: true, data: project };
  } catch (error) {
    console.error("[actions/projects/create]", error);
    return { success: false, error: "Failed to create project" };
  }
}

export async function getProjects() {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const projects = await prisma.project.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: {
        _count: {
          select: { scripts: true, videos: true },
        },
      },
    });

    return { success: true, data: projects };
  } catch (error) {
    console.error("[actions/projects/list]", error);
    return { success: false, error: "Failed to load projects" };
  }
}

export async function deleteProject(projectId: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };

    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project || project.userId !== user.id) {
      return { success: false, error: "Not found" };
    }

    await prisma.project.delete({ where: { id: projectId } });
    revalidatePath("/projects");
    return { success: true };
  } catch (error) {
    console.error("[actions/projects/delete]", error);
    return { success: false, error: "Failed to delete project" };
  }
}
