import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Loader2, RefreshCw, Calendar, Clock, AlertCircle, CheckCircle2, XCircle, Activity, Stethoscope } from 'lucide-react';

export default function MyBookingsPage() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAppointments = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    
    const { data, error: fetchError } = await supabase
      .from('appointments')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setAppointments(data || []);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    // eslint-disable-next-line
    fetchAppointments();
  }, [fetchAppointments]);

  const handleCancel = async (id) => {
    if (!confirm('Are you sure you want to cancel this appointment request?')) return;
    
    const { error: updateError } = await supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id)
      .eq('user_id', user.id);

    if (updateError) {
      alert('Failed to cancel appointment: ' + updateError.message);
    } else {
      fetchAppointments();
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 border border-amber-500/20"><AlertCircle className="h-3 w-3" /> Pending</span>;
      case 'approved':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-500 border border-green-500/20"><CheckCircle2 className="h-3 w-3" /> Approved</span>;
      case 'rejected':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-500 border border-red-500/20"><XCircle className="h-3 w-3" /> Rejected</span>;
      case 'completed':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-500 border border-blue-500/20"><Activity className="h-3 w-3" /> Completed</span>;
      case 'cancelled':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1 text-xs font-semibold text-slate-500 border border-slate-500/20"><XCircle className="h-3 w-3" /> Cancelled</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1 text-xs font-semibold text-slate-500 border border-slate-500/20">{status}</span>;
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-12 md:px-10 flex-1">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end mb-10">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">My Bookings</h1>
          <p className="mt-2 text-muted-foreground">Manage and track your dental appointments securely.</p>
        </div>
        <button 
          onClick={fetchAppointments}
          className="flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-8 rounded-xl bg-red-500/10 p-4 text-sm text-red-500 border border-red-500/20">
          Error loading appointments: {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[2rem] border border-border/60 bg-card/40 backdrop-blur">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">Loading your appointments...</p>
        </div>
      ) : appointments.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[2rem] border border-border/60 bg-card/40 backdrop-blur text-center px-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary mb-4">
            <Calendar className="h-8 w-8" />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground">No appointments found</h3>
          <p className="mt-2 text-muted-foreground max-w-sm">You haven't requested any dental appointments yet. Return to the home page to book your first visit!</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {appointments.map((appt) => (
            <div key={appt.id} className="group relative overflow-hidden rounded-[2rem] border border-border/60 bg-card/60 p-6 shadow-luxe backdrop-blur transition-colors hover:bg-card sm:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                
                {/* Info block */}
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {getStatusBadge(appt.status)}
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      ID: {appt.id.split('-')[0]}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-2xl font-bold text-foreground">{appt.treatment}</h3>
                  
                  <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-primary" />
                      <span>Dr. Akanksha Auti</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{new Date(appt.appointment_date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{appt.preferred_time}</span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-background/50 p-4 border border-border/40">
                    <p className="text-sm"><span className="font-semibold text-foreground">Patient:</span> <span className="text-muted-foreground">{appt.patient_name}</span></p>
                    {appt.message && (
                      <p className="text-sm mt-2"><span className="font-semibold text-foreground">Message:</span> <span className="text-muted-foreground">{appt.message}</span></p>
                    )}
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-4">
                    Requested on {new Date(appt.created_at).toLocaleString()}
                  </p>
                </div>

                {/* Actions */}
                {appt.status === 'pending' && (
                  <div className="flex shrink-0 items-center justify-end">
                    <button 
                      onClick={() => handleCancel(appt.id)}
                      className="rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                    >
                      Cancel Request
                    </button>
                  </div>
                )}
                
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
