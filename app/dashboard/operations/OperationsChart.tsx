'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function OperationsChart({ data }: { data: any[] }) {
  return (
    <div className="h-96 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
          <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#334155', fontWeight: 600}} width={120} />
          <Tooltip 
             cursor={{fill: 'rgba(226, 232, 240, 0.4)'}} 
             contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}}
             itemStyle={{fontWeight: 'bold'}}
          />
          <Legend wrapperStyle={{paddingTop: '20px'}} />
          <Bar dataKey="hoursPending" name="Est. Hours Pending" fill="#3b82f6" radius={[0, 8, 8, 0]} barSize={28} />
          <Bar dataKey="taskCount" name="Total Tasks Assigned" fill="#94a3b8" radius={[0, 8, 8, 0]} barSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
