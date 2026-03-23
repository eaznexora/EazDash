'use client'
import { Bell, MagnifyingGlass, List } from "@phosphor-icons/react";

export default function Header({ user }: { user: any }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-500 hover:text-slate-900"><List size={24} weight="bold" /></button>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-500 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all shadow-inner">
          <MagnifyingGlass size={18} weight="bold" />
          <input type="text" placeholder="Search across agency..." className="bg-transparent border-none outline-none text-sm w-64 text-slate-900 font-medium placeholder-slate-400" />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative text-slate-400 hover:text-blue-600 transition duration-200">
          <Bell size={24} weight="fill" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-slate-900 leading-tight">{user?.name || "User"}</p>
            <p className="text-xs text-blue-600 font-bold uppercase tracking-wide">{user?.role || "Employee"}</p>
          </div>
          {user?.image ? (
            <img src={user.image} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-slate-200 shadow-sm object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 text-white flex items-center justify-center font-bold shadow-md">
              {user?.name?.charAt(0) || "U"}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
