import { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Lock, User, Phone, ArrowRight, Loader2, ShieldCheck, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (isLogin) {
      const { error } = await signIn(username, password);
      if (error) {
        setError(error.message);
      } else {
        onClose();
      }
    } else {
      const { error } = await signUp(username, password, phone, fullName, email);
      if (error) {
        setError(error.message);
      } else {
        setSuccess('Account created successfully! You are now logged in.');
        setTimeout(() => onClose(), 1500);
      }
    }
    setLoading(false);
  };

  const goToAdmin = () => {
    onClose();
    navigate('/admin/login');
  };

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm sm:p-6">
      <div className="relative w-full max-w-md max-h-[100dvh] sm:max-h-[90dvh] overflow-y-auto rounded-[2rem] border border-border/60 bg-card p-8 shadow-luxe animate-in fade-in zoom-in-95 duration-300 scrollbar-hide">
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full bg-muted/50 p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isLogin ? 'Sign in to book and manage appointments.' : 'Sign up to access premium dental care.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-500/10 p-4 text-sm text-red-500 border border-red-500/20">
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-6 rounded-xl bg-green-500/10 p-4 text-sm text-green-500 border border-green-500/20">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
                  <User className="h-4 w-4" />
                </div>
                <input 
                  type="text" 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
                  placeholder="Full Name" 
                />
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                </div>
                <input 
                  type="tel" 
                  required 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
                  placeholder="Phone Number" 
                />
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
                  placeholder="Email (Optional)" 
                />
              </div>
            </>
          )}

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
              <User className="h-4 w-4" />
            </div>
            <input 
              type="text" 
              required 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
              placeholder="Username" 
            />
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-muted-foreground">
              <Lock className="h-4 w-4" />
            </div>
            <input 
              type="password" 
              required 
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border/60 bg-background/50 py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" 
              placeholder="Password" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-blue px-6 py-4 text-sm font-medium text-white shadow-soft disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (isLogin ? 'Sign In' : 'Create Account')}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-4 text-sm text-muted-foreground">
          <div>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button" 
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="font-semibold text-primary transition-colors hover:text-primary/80 hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>
          
          <div className="w-full border-t border-border/60 pt-4">
            <button 
              onClick={goToAdmin}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
