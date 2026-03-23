'use client'
import { clockIn, clockOut } from "./actions";
import { useTransition } from "react";

export function ClockInButton({ taskId }: { taskId: string }) {
  const [isPending, startTransition] = useTransition();
  return (
    <button 
      onClick={() => startTransition(() => clockIn(taskId))}
      disabled={isPending}
      className="bg-blue-600 text-white font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
    >
      {isPending ? 'Starting...' : 'Clock In'}
    </button>
  );
}

export function ClockOutButton({ logId }: { logId: string }) {
  const [isPending, startTransition] = useTransition();
  return (
    <button 
      onClick={() => startTransition(() => clockOut(logId))}
      disabled={isPending}
      className="bg-red-600 text-white font-medium px-4 py-2 mt-2 rounded-md hover:bg-red-700 transition disabled:opacity-50"
    >
      {isPending ? 'Ending Session...' : 'Clock Out (End Task)'}
    </button>
  );
}
