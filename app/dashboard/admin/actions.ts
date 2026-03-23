'use server'
import dbConnect from "@/lib/mongoose";
import { Task } from "@/lib/models";
import { revalidatePath } from "next/cache";

export async function delegateTask(formData: FormData) {
  await dbConnect();
  
  const title = formData.get("title") as string;
  const projectId = formData.get("projectId") as string;
  const assignedUserId = formData.get("assignedUserId") as string;
  const estHours = Number(formData.get("estHours"));

  if (!title || !projectId || !assignedUserId) throw new Error("Missing fields");

  await Task.create({
    title,
    projectId,
    assignedUserId,
    estHours,
    status: "Pending"
  });

  revalidatePath('/dashboard/admin');
  revalidatePath('/dashboard/employee');
}
