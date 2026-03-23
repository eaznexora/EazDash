'use server'
import dbConnect from "@/lib/mongoose";
import { TimeLog } from "@/lib/models";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import { revalidatePath } from "next/cache";

export async function clockIn(taskId: string) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");
  await dbConnect();

  await TimeLog.create({
    taskId,
    userId: (session.user as any).id,
    clockIn: new Date()
  });

  revalidatePath('/dashboard/employee');
}

export async function clockOut(logId: string) {
  await dbConnect();
  const log = await TimeLog.findById(logId);
  if (!log) throw new Error("Log missing");
  
  log.clockOut = new Date();
  const diffHours = (log.clockOut.getTime() - log.clockIn.getTime()) / (1000 * 60 * 60);
  log.totalHours = diffHours;
  await log.save();

  revalidatePath('/dashboard/employee');
}
