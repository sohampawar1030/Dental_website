import { useState, useRef, useEffect } from 'react';
import { LogOut, ChevronDown, CalendarDays } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';

export default function UserMenu() {
  const { user, signOut } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) {
    return (
      <>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-glow inline-flex items-center rounded-full gradient-blue px-6 py-2.5 text-sm font-medium shadow-soft text-white"
        >
          Sign In
        </button>
        <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </>
    );
  }

  const displayName = user.username || user.user_metadata?.full_name || 'User';
  const initials = displayName.substring(0, 2).toUpperCase();

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-2 rounded-full border border-border/50 bg-card/60 p-1 pr-3 shadow-sm backdrop-blur transition-all hover:bg-card"
      >
        <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
          {initials}
        </div>
        <span className="max-w-[100px] truncate text-sm font-medium text-foreground">
          {displayName}
        </span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-border/60 bg-card shadow-luxe animate-in fade-in slide-in-from-top-2">
          <div className="border-b border-border/50 px-4 py-3">
            <p className="truncate text-sm font-medium text-foreground">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
          </div>
          <div className="p-1">
            <button 
              onClick={() => {
                setIsDropdownOpen(false);
                navigate('/bookings');
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <CalendarDays className="h-4 w-4" />
              My Bookings
            </button>
            <button 
              onClick={() => {
                signOut();
                setIsDropdownOpen(false);
                navigate('/');
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
