import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

export default function AdminLogin() {
  const { user, signIn, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in as admin, redirect to dashboard
  useEffect(() => {
    if (!authLoading && user && user.email === import.meta.env.VITE_ADMIN_EMAIL) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);

  if (authLoading) {
    return (
      <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error, data } = await signIn(email, password);

    if (error) {
      toast.error('Invalid admin credentials');
      setLoading(false);
      return;
    }

    // Verify admin role by email
    if (data?.user?.email !== import.meta.env.VITE_ADMIN_EMAIL) {
      await signOut();
      toast.error('Invalid admin credentials');
      setLoading(false);
      return;
    }

    toast.success('Admin Login Successful');
    navigate('/admin/dashboard');
  };

  return (
    <div className="relative isolate flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden px-6 py-12 md:px-10">
      <div className="animated-bg absolute inset-0 -z-10 opacity-50"></div>
      
      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl gradient-blue text-white shadow-soft">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">Admin Portal</h1>
          <p className="mt-2 text-muted-foreground">Sign in to manage appointments securely.</p>
        </div>

        <div className="rounded-[2rem] border border-border/60 bg-card/60 p-8 shadow-luxe backdrop-blur sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Admin Email</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                </div>
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
                  placeholder="admin3236@gmail.com" 
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
                  <Lock className="h-4 w-4" />
                </div>
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
                  placeholder="••••••••" 
                  disabled={loading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-blue px-6 py-4 text-sm font-medium text-white shadow-soft disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Secure Sign In'}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
