'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartLineUp, UsersThree, PresentationChart, Money, ChartPieSlice, ShieldCheck, SignOut } from "@phosphor-icons/react";
import { signOut } from "next-auth/react";

export default function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();

  const links = [
    { name: "Executive", href: "/dashboard/executive", icon: ChartPieSlice },
    { name: "Financial", href: "/dashboard/financial", icon: Money },
    { name: "Operations", href: "/dashboard/operations", icon: UsersThree },
    { name: "Sales", href: "/dashboard/sales", icon: PresentationChart },
    { name: "Marketing", href: "/dashboard/marketing", icon: ChartLineUp },
  ];

  return (
    <aside className="w-[280px] shrink-0 bg-[#0f172a] text-slate-300 hidden md:flex flex-col sticky top-0 h-screen border-r border-[#1e293b] shadow-xl">
      <div className="p-6 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-[0_0_15px_rgba(37,99,235,0.4)]">E</div>
          <span className="text-2xl font-black text-white tracking-tight">Nexora</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {role === "ADMIN" && links.map((link) => {
          const isActive = pathname.startsWith(link.href);
          const Icon = link.icon;
          return (
            <Link key={link.name} href={link.href} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 \${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
              <Icon size={20} weight={isActive ? "fill" : "regular"} />
              {link.name}
            </Link>
          );
        })}

        <div className="pt-6 mt-6 border-t border-slate-800 space-y-1">
           <Link href="/dashboard/employee" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 \${pathname.startsWith("/dashboard/employee") ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
             <UsersThree size={20} />
             My Tasks
           </Link>
           {role === "ADMIN" && (
             <Link href="/dashboard/admin" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 \${pathname.startsWith("/dashboard/admin") ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
               <ShieldCheck size={20} />
               Admin Central
             </Link>
           )}
        </div>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button onClick={() => signOut()} className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors font-semibold">
          <SignOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
