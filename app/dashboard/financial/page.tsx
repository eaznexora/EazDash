import dbConnect from "@/lib/mongoose";
import { Project, TimeLog } from "@/lib/models";
import FinancialCharts from "./FinancialCharts"; 

export const dynamic = 'force-dynamic';

export default async function FinancialDashboard() {
  await dbConnect();
  
  // Real-time Total Revenue Aggregate mapping MongoDB Project States
  const projects = await Project.find({ status: { $in: ['Active', 'Completed'] } }).lean();
  const totalRevenue = projects.reduce((sum, p) => sum + ((p as any).budget || 0), 0);

  // Real-time Cost Execution measuring logged clock iterations normalized arbitrarily at $50/hr agency cost 
  const logs = await TimeLog.find().lean();
  const totalHours = logs.reduce((sum, l) => sum + ((l as any).totalHours || 0), 0);
  const totalCost = totalHours * 50; 

  // P&L Metric
  const profitMargin = totalRevenue > 0 ? ((totalRevenue - totalCost) / totalRevenue * 100).toFixed(1) : 0;

  const waterfallData = [
    { name: 'Gross Billed Revenue', value: totalRevenue, fill: '#2563eb' },
    { name: 'Executed Labor Costs', value: -totalCost, fill: '#ef4444' },
    { name: 'Net Agency Income', value: totalRevenue - totalCost, fill: totalRevenue > totalCost ? '#22c55e' : '#f97316' }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
         <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">Real-Time Financial P&L</h1>
         <p className="text-slate-500 font-medium">Aggregating live project budgets against exact physical hours logged by staff.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
           <p className="text-slate-500 font-bold uppercase tracking-wider text-xs mb-2">Total Project Pipelines</p>
           <h2 className="text-4xl font-black text-slate-900">${totalRevenue.toLocaleString()}</h2>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
           <p className="text-slate-500 font-bold uppercase tracking-wider text-xs mb-2">Internal Labor Cost</p>
           <h2 className="text-4xl font-black text-red-600">-${totalCost.toLocaleString()}</h2>
           <p className="text-sm mt-3 text-slate-400 font-medium">Based on {totalHours.toFixed(1)} aggregated clock hours.</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-3xl shadow-sm border border-emerald-200">
           <p className="text-emerald-700 font-bold uppercase tracking-wider text-xs mb-2">Live Profit Margin</p>
           <h2 className="text-4xl font-black text-emerald-600">{profitMargin}%</h2>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 mt-8">
         <h3 className="text-xl font-bold mb-8 text-slate-900">P&L Waterfall Structure</h3>
         <FinancialCharts waterfallData={waterfallData} />
      </div>
    </div>
  )
}
