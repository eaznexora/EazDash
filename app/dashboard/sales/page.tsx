import dbConnect from "@/lib/mongoose";
import { Project } from "@/lib/models";
import SalesFunnelChart from "./SalesFunnelChart";

export const dynamic = 'force-dynamic';

export default async function SalesDashboard() {
  await dbConnect();
  
  const projects = await Project.find().lean();
  
  let pipeline: Record<string, number> = {
    Lead: 0,
    Active: 0,
    Paused: 0,
    Completed: 0
  };

  projects.forEach((p: any) => {
    if (pipeline[p.status] !== undefined) {
      pipeline[p.status]++;
    }
  });

  const funnelData = Object.keys(pipeline).map(key => ({
    stage: key,
    count: pipeline[key],
    fill: key === 'Lead' ? '#cbd5e1' : key === 'Active' ? '#3b82f6' : key === 'Completed' ? '#22c55e' : '#f59e0b'
  }));

  const sortMap: any = { 'Lead': 1, 'Active': 2, 'Paused': 3, 'Completed': 4 };
  funnelData.sort((a, b) => sortMap[a.stage] - sortMap[b.stage]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
         <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">Sales Pipeline</h1>
         <p className="text-slate-500 font-medium">Real-time aggregate of CRM Project phases tracking contract progression.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
         <h3 className="text-xl font-bold mb-8 text-slate-900">Project Funnel Distribution</h3>
         <SalesFunnelChart data={funnelData} />
      </div>
    </div>
  );
}
