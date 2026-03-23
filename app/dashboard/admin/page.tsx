import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import dbConnect from "@/lib/mongoose";
import { TimeLog, User, Project } from "@/lib/models";
import { redirect } from "next/navigation";
import DelegateForm from "./DelegateForm";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  
  // Guard clause executing hard redirect if arbitrary employee probes admin path configurations
  if (!session || (session.user as any).role !== "ADMIN") {
    redirect("/dashboard/employee");
  }

  await dbConnect();
  
  // Query Unclosed Session Tracking Logs Intersecting Profiles Instantly
  const activeLogs = await TimeLog.find({ clockOut: null })
    .populate("userId", "name email")
    .populate("taskId", "title projectId")
    .lean();

  const employees = await User.find({ role: "EMPLOYEE" }).lean();
  const projects = await Project.find({ status: "Active" }).lean();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Command Center</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Active Workers Telemetry Panel */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            Who is working now?
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 font-semibold">Employee</th>
                  <th className="pb-3 font-semibold">Active Task Assigned</th>
                  <th className="pb-3 font-semibold text-right">Time Clocked In</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {activeLogs.length === 0 ? (
                  <tr><td colSpan={3} className="py-8 text-center text-slate-400 italic">No employees currently clocked in.</td></tr>
                ) : activeLogs.map((log: any) => (
                  <tr key={log._id.toString()} className="hover:bg-slate-50 transition">
                    <td className="py-4 font-semibold text-slate-900">{log.userId?.name || "Unknown"}</td>
                    <td className="py-4 text-slate-600 font-medium">{log.taskId?.title || "N/A"}</td>
                    <td className="py-4 text-slate-500 text-right">
                       {new Date(log.clockIn).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Task Assignment Interface */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Delegate New Task</h2>
          <DelegateForm 
             employees={JSON.parse(JSON.stringify(employees))} 
             projects={JSON.parse(JSON.stringify(projects))} 
          />
        </div>

      </div>
    </div>
  );
}
