import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import dbConnect from "@/lib/mongoose";
import { Task, TimeLog } from "@/lib/models";
import { ClockInButton, ClockOutButton } from "./ClientButtons";

export default async function EmployeeDashboard() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return <div className="p-8">Unauthorized</div>;

  await dbConnect();
  
  const tasks = await Task.find({ assignedUserId: (session.user as any).id })
                          .populate('projectId')
                          .lean();
                          
  const activeLog = await TimeLog.findOne({ userId: (session.user as any).id, clockOut: null }).lean();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">My Assigned Tasks</h1>
      <p className="text-gray-500 mb-8">Select a task below to begin logging billable agency hours.</p>
      
      {activeLog && (
        <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-8 rounded-r-lg shadow-sm">
          <div className="flex justify-between items-center">
             <div>
                <h3 className="text-green-800 font-bold text-lg mb-1">Active Session Running...</h3>
                <p className="text-green-700 text-sm">You are currently clocked in and accumulating time.</p>
             </div>
             <ClockOutButton logId={(activeLog as any)._id.toString()} />
          </div>
        </div>
      )}

      <div className="grid gap-4">
         {tasks.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 p-8 text-center rounded-xl text-slate-500">
               No active tasks assigned to your queue!
            </div>
         ) : tasks.map((t: any) => (
           <div key={t._id.toString()} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center transition hover:shadow-md">
             <div>
               <h3 className="font-bold text-lg text-slate-900">{t.title}</h3>
               <div className="mt-1 flex gap-4 text-sm text-slate-500 font-medium">
                  <span className="bg-slate-100 px-2 py-1 rounded text-slate-700">Est: {t.estHours}h</span>
                  <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded capitalize">{t.status}</span>
               </div>
             </div>
             <div>
               {!activeLog && (
                 <ClockInButton taskId={t._id.toString()} />
               )}
             </div>
           </div>
         ))}
      </div>
    </div>
  );
}
