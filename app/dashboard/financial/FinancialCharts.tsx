'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function FinancialCharts({ waterfallData }: { waterfallData: any[] }) {
  return (
    <div className="h-96 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontWeight: 600}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(val) => '$' + val/1000 + 'k'} />
          <Tooltip 
             cursor={{fill: 'rgba(226, 232, 240, 0.4)'}} 
             contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}}
             cursorStyle={{ strokeWidth: 0 }}
             itemStyle={{color: '#0f172a', fontWeight: 'bold'}}
          />
          <Bar dataKey="value" radius={[8, 8, 8, 8]}>
            {waterfallData.map((entry, index) => (
              <Cell key={`cell-\${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
