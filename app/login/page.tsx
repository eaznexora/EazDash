'use client'
import { useState, useEffect, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeClosed } from '@phosphor-icons/react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Safely extract optional query string properties without exploding Next.js 14 hydration bounds
  const isRegistered = searchParams.get('registered') === 'true';

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    // Fires Google Native OAuth seamlessly routing exact employee endpoints post extraction
    await signIn('google', { callbackUrl: '/dashboard/employee' }); 
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const res = await signIn('credentials', { redirect: false, email, password });
      
      if (res?.error) {
        setError(res.error); 
        setLoading(false);
      } else {
        // Query server boundary securely handling dynamic redirections identically
        const sessionRes = await fetch('/api/auth/session');
        const sessionData = await sessionRes.json();
        if (sessionData?.user?.role === 'ADMIN') {
           router.push('/dashboard/executive');
        } else {
           router.push('/dashboard/employee'); 
        }
      }
    } catch {
      setError("An unexpected network error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-tr from-slate-800 to-slate-900 text-white rounded-2xl flex items-center justify-center text-3xl font-black mx-auto mb-6 shadow-lg shadow-slate-600/30">E</div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="text-slate-500 mt-2 font-medium">Log in to access your EazDash suite.</p>
        </div>

        {isRegistered && !error && (
           <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 text-sm font-bold rounded-xl border border-emerald-200 text-center animate-pulse">Account created! You may sign in.</div>
        )}
        
        {error && <div className="mb-6 p-4 bg-red-50 text-red-500 text-sm font-bold rounded-xl border border-red-200 text-center">{error}</div>}

        <button 
           onClick={handleGoogleLogin} 
           disabled={googleLoading || loading}
           type="button"
           className="w-full flex items-center justify-center gap-3 bg-white text-slate-700 border border-slate-300 font-bold py-3.5 rounded-xl hover:bg-slate-50 transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed mb-6"
        >
          <svg className="w-5 h-5" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
            <path fill="none" d="M0 0h48v48H0z"></path>
          </svg>
          {googleLoading ? 'Connecting...' : 'Sign in with Google'}
        </button>

        <div className="flex items-center gap-4 mb-6">
           <div className="h-px bg-slate-200 flex-1"></div>
           <span className="text-slate-400 font-semibold text-xs tracking-wider uppercase">Or sign in with email</span>
           <div className="h-px bg-slate-200 flex-1"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Email Address</label>
            <input name="email" type="email" required className="w-full px-4 py-3.5 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white focus:border-transparent transition-all font-medium text-slate-900 placeholder-slate-400" placeholder="agency@eaznexora.com" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Password</label>
            <div className="relative">
              <input name="password" type={showPassword ? "text" : "password"} required className="w-full px-4 py-3.5 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white focus:border-transparent transition-all font-medium text-slate-900 placeholder-slate-400 pr-12" placeholder="••••••••" />
              <button 
                 type="button" 
                 onClick={() => setShowPassword(!showPassword)}
                 className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                  {showPassword ? <Eye size={22} weight="bold" /> : <EyeClosed size={22} weight="bold" />}
              </button>
            </div>
          </div>
          <div className="pt-2">
             <button disabled={loading || googleLoading} className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed text-lg">
               {loading ? 'Authenticating...' : 'Secure Sign In'}
             </button>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500 font-medium">
           Don't have agency access? <Link href="/register" className="text-slate-900 underline hover:text-blue-600 font-bold ml-1 transition-colors">Create Account</Link>
        </div>
      </div>
    </div>
  );
}

// Suspense wrapper prevents implicit Next.js 14 client boundaries exploding statically
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading Session...</div>}>
      <LoginForm />
    </Suspense>
  )
}
