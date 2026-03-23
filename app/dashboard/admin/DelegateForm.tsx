'use client'
import { delegateTask } from "./actions";
import { useTransition, useRef } from "react";

export default function DelegateForm({ employees, projects }: { employees: any[], projects: any[] }) {
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      delegateTask(formData).then(() => {
        formRef.current?.reset();
      });
    });
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-4 text-sm gap-2 flex flex-col">
      <div>
        <label className="block text-slate-700 font-medium mb-1">Task Title</label>
        <input name="title" required className="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Design Homepage UI" />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
           <label className="block text-slate-700 font-medium mb-1">Assign To</label>
           <select name="assignedUserId" required className="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
             <option value="">Select Employee...</option>
             {employees.map(e => <option key={e._id.toString()} value={e._id.toString()}>{e.name}</option>)}
           </select>
        </div>
        <div>
           <label className="block text-slate-700 font-medium mb-1">Link Project</label>
           <select name="projectId" required className="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
             <option value="">Select Project...</option>
             {projects.map(p => <option key={p._id.toString()} value={p._id.toString()}>{p.name}</option>)}
           </select>
        </div>
      </div>

      <div>
        <label className="block text-slate-700 font-medium mb-1">Estimated Hours</label>
        <input name="estHours" type="number" min="1" required className="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 8" />
      </div>

      <button disabled={isPending} className="w-full bg-slate-900 text-white font-medium p-3 rounded-lg hover:bg-slate-800 transition disabled:opacity-50 mt-2">
        {isPending ? 'Delegating securely...' : 'Assign Task'}
      </button>
    </form>
  );
}
