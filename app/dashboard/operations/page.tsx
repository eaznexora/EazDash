import dbConnect from "@/lib/mongoose";
import { User, Task } from "@/lib/models";
import OperationsChart from "./OperationsChart";

export const dynamic = 'force-dynamic';

export default async function OperationsDashboard() {
  await dbConnect();
  
  const employees = await User.find({ role: "EMPLOYEE" }).lean();
  const tasks = await Task.find({ status: { $ne: 'Completed' } }).lean();
  
  const workloadData = employees.map((emp) => {
     const empTasks = tasks.filter((t: any) => t.assignedUserId?.toString() === emp._id.toString());
     const totalEstHours = empTasks.reduce((sum: number, t: any) => sum + (t.estHours || 0), 0);
     return {
        name: emp.name,
        taskCount: empTasks.length,
        hoursPending: totalEstHours
     };
  });

  workloadData.sort((a, b) => b.hoursPending - a.hoursPending);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
         <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">Agency Operations</h1>
         <p className="text-slate-500 font-medium">Live resource utilization showing which employees have too many tasks.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
         <h3 className="text-xl font-bold mb-8 text-slate-900">Current Workload Distribution (Hours)</h3>
         <OperationsChart data={workloadData} />
      </div>
    </div>
  );
}
