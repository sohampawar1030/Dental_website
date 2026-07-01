import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { 
  LayoutDashboard, Calendar, PlusCircle, Users, Settings as SettingsIcon, LogOut, 
  Menu, X, Loader2, CheckCircle2, AlertCircle, XCircle, Activity,
  Eye, Trash2, CalendarDays, Clock, User, Phone, Mail, Stethoscope, Paperclip,
  Search, Filter, RefreshCcw, Download, Bell, Save, Edit3
} from 'lucide-react';

export default function AdminDashboard() {
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Notifications State
  const [showNotifications, setShowNotifications] = useState(false);

  // Modals & Forms State
  const [viewBooking, setViewBooking] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState(null);
  const [deleteModalId, setDeleteModalId] = useState(null);
  
  // Create Form State
  const [formData, setFormData] = useState({
    patient_name: '',
    phone: '',
    email: '',
    appointment_date: '',
    appointment_time: 'Morning (9:00 AM - 12:00 PM)',
    treatment: 'General Consultation',
    message: ''
  });
  const [saving, setSaving] = useState(false);

  // Mock Settings State
  const [settingsForm, setSettingsForm] = useState({
    clinicName: 'Dental Care Pro',
    emailNotifications: true,
    smsNotifications: false,
    autoApprove: false
  });

  const fetchAppointments = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch error:', error);
      toast.error('Failed to load bookings: ' + error.message);
    } else {
      console.log(`Fetch success: ${data?.length || 0} records returned.`);
      setAppointments(data || []);
      if (isRefresh) toast.success('Data refreshed successfully');
    }
    
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchAppointments();

    const subscription = supabase
      .channel('public:appointments')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, (payload) => {
        console.log('Realtime update received for appointments:', payload);
        fetchAppointments();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [fetchAppointments]);

  // Filtered Appointments
  const filteredAppointments = useMemo(() => {
    return appointments.filter(appt => {
      const matchesSearch = 
        appt.patient_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        appt.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        appt.phone_number?.includes(searchQuery) ||
        appt.id.includes(searchQuery);
        
      const matchesStatus = statusFilter === 'all' || appt.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [appointments, searchQuery, statusFilter]);

  // Analytics
  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    approved: appointments.filter(a => a.status === 'approved').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    rejected: appointments.filter(a => a.status === 'rejected').length,
  };

  // Patients Extraction (Unique emails)
  const uniquePatients = useMemo(() => {
    const map = new Map();
    appointments.forEach(appt => {
      if (appt.email && !map.has(appt.email)) {
        map.set(appt.email, {
          name: appt.patient_name,
          email: appt.email,
          phone: appt.phone_number,
          totalVisits: appointments.filter(a => a.email === appt.email).length,
          lastVisit: appt.created_at
        });
      }
    });
    return Array.from(map.values());
  }, [appointments]);

  const handleStatusChange = async (id, newStatus) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      toast.error('Failed to update status');
    } else {
      let toastMsg = `Booking ${newStatus} successfully!`;
      if (newStatus === 'approved') toastMsg = 'Appointment approved';
      if (newStatus === 'rejected') toastMsg = 'Appointment rejected';
      if (newStatus === 'completed') toastMsg = 'Treatment marked completed';
      
      toast.success(toastMsg);
      fetchAppointments();
      
      // Update local view model if open
      if (viewBooking && viewBooking.id === id) {
        setViewBooking({ ...viewBooking, status: newStatus });
      }
    }
  };

  const confirmDelete = async () => {
    if (!deleteModalId) return;
    
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', deleteModalId);

    if (error) {
      toast.error('Failed to delete booking');
    } else {
      toast.success('Booking deleted successfully');
      setDeleteModalId(null);
      fetchAppointments();
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const { error } = await supabase.from('appointments').insert([
      {
        patient_name: formData.patient_name,
        email: formData.email,
        phone_number: formData.phone,
        appointment_date: formData.appointment_date,
        preferred_time: formData.appointment_time,
        treatment: formData.treatment,
        message: formData.message,
        status: 'approved',
        created_by_admin: true
      }
    ]);

    if (error) {
      toast.error('Failed to create booking: ' + error.message);
    } else {
      toast.success('Booking created successfully!');
      setFormData({
        patient_name: '', phone: '', email: '', appointment_date: '',
        appointment_time: 'Morning (9:00 AM - 12:00 PM)', treatment: 'General Consultation', message: ''
      });
      fetchAppointments();
      setActiveTab('bookings');
    }
    setSaving(false);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from('appointments')
      .update({
        patient_name: editFormData.patient_name,
        email: editFormData.email,
        phone_number: editFormData.phone_number,
        appointment_date: editFormData.appointment_date,
        preferred_time: editFormData.preferred_time,
        treatment: editFormData.treatment,
        message: editFormData.message,
        updated_at: new Date().toISOString()
      })
      .eq('id', editFormData.id);

    if (error) {
      toast.error('Failed to update booking');
    } else {
      toast.success('Booking updated successfully');
      setViewBooking(editFormData);
      setIsEditMode(false);
      fetchAppointments();
    }
  };

  const handleExportCSV = () => {
    if (filteredAppointments.length === 0) {
      toast.error('No data to export');
      return;
    }
    const headers = ['ID', 'Patient Name', 'Email', 'Phone', 'Treatment', 'Date', 'Time', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredAppointments.map(a => 
        [a.id, `"${a.patient_name}"`, a.email, a.phone_number, `"${a.treatment}"`, a.appointment_date, `"${a.preferred_time}"`, a.status].join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bookings_export_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    toast.success('Export started');
  };

  const handleSettingsSave = (e) => {
    e.preventDefault();
    toast.success('Settings updated successfully');
  };

  const handleLogout = async () => {
    await signOut();
    // Context handles redirect via AdminLogin or ProtectedRoute
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-500"><AlertCircle className="h-3 w-3" /> Pending</span>;
      case 'approved': return <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-500"><CheckCircle2 className="h-3 w-3" /> Approved</span>;
      case 'rejected': return <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-500"><XCircle className="h-3 w-3" /> Rejected</span>;
      case 'completed': return <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-500"><Activity className="h-3 w-3" /> Completed</span>;
      default: return <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-2.5 py-1 text-xs font-medium text-slate-500">{status}</span>;
    }
  };

  const renderSidebar = () => (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-border/60 bg-card/95 backdrop-blur transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-16 items-center justify-between px-6 border-b border-border/60">
        <span className="font-display text-lg font-bold text-foreground">Admin Portal</span>
        <button className="md:hidden text-muted-foreground" onClick={() => setIsSidebarOpen(false)}>
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="space-y-1 p-4">
        <button onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
          <LayoutDashboard className="h-4 w-4" /> Dashboard
        </button>
        <button onClick={() => { setActiveTab('bookings'); setIsSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeTab === 'bookings' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
          <Calendar className="h-4 w-4" /> All Bookings
        </button>
        <button onClick={() => { setActiveTab('create'); setIsSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeTab === 'create' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
          <PlusCircle className="h-4 w-4" /> Create Booking
        </button>
        <button onClick={() => { setActiveTab('patients'); setIsSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeTab === 'patients' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
          <Users className="h-4 w-4" /> Patients
        </button>
        <button onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
          <SettingsIcon className="h-4 w-4" /> Settings
        </button>
      </nav>
      <div className="absolute bottom-4 left-4 right-4">
        <button onClick={handleLogout} className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-500 hover:text-white">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-[calc(100vh-8rem)] w-full bg-background">
      {isSidebarOpen && <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden" onClick={() => setIsSidebarOpen(false)} />}
      
      {renderSidebar()}

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/60 bg-background/95 px-6 backdrop-blur">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-foreground" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="font-display text-lg font-bold text-foreground capitalize">
              {activeTab === 'create' ? 'Create New Booking' : activeTab}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-full bg-muted/50 p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <Bell className="h-5 w-5" />
                {stats.pending > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-red-500 ring-2 ring-background"></span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-border/60 bg-card p-4 shadow-luxe">
                  <h4 className="font-semibold text-foreground mb-3">Notifications</h4>
                  {stats.pending > 0 ? (
                    <div className="text-sm text-muted-foreground">You have {stats.pending} new pending booking(s) that require approval.</div>
                  ) : (
                    <div className="text-sm text-muted-foreground">No new notifications.</div>
                  )}
                  <button onClick={() => { setActiveTab('bookings'); setStatusFilter('pending'); setShowNotifications(false); }} className="mt-4 w-full rounded-lg bg-primary/10 py-2 text-xs font-semibold text-primary hover:bg-primary/20">View Pending</button>
                </div>
              )}
            </div>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              SA
            </div>
          </div>
        </header>

        <div className="p-6 md:p-8">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              {/* Dashboard Overview Tab */}
              {activeTab === 'dashboard' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div onClick={() => { setActiveTab('bookings'); setStatusFilter('all'); }} className="cursor-pointer rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-transform hover:scale-105">
                      <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
                      <p className="mt-2 text-3xl font-bold text-foreground">{stats.total}</p>
                    </div>
                    <div onClick={() => { setActiveTab('bookings'); setStatusFilter('pending'); }} className="cursor-pointer rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 shadow-sm transition-transform hover:scale-105">
                      <p className="text-sm font-medium text-amber-500">Pending</p>
                      <p className="mt-2 text-3xl font-bold text-foreground">{stats.pending}</p>
                    </div>
                    <div onClick={() => { setActiveTab('bookings'); setStatusFilter('approved'); }} className="cursor-pointer rounded-2xl border border-green-500/20 bg-green-500/5 p-6 shadow-sm transition-transform hover:scale-105">
                      <p className="text-sm font-medium text-green-500">Approved</p>
                      <p className="mt-2 text-3xl font-bold text-foreground">{stats.approved}</p>
                    </div>
                    <div onClick={() => { setActiveTab('bookings'); setStatusFilter('completed'); }} className="cursor-pointer rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 shadow-sm transition-transform hover:scale-105">
                      <p className="text-sm font-medium text-blue-500">Completed</p>
                      <p className="mt-2 text-3xl font-bold text-foreground">{stats.completed}</p>
                    </div>
                    <div onClick={() => { setActiveTab('bookings'); setStatusFilter('rejected'); }} className="cursor-pointer rounded-2xl border border-red-500/20 bg-red-500/5 p-6 shadow-sm transition-transform hover:scale-105">
                      <p className="text-sm font-medium text-red-500">Rejected</p>
                      <p className="mt-2 text-3xl font-bold text-foreground">{stats.rejected}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-display text-xl font-bold text-foreground">Recent Activity</h3>
                      <button onClick={() => { setActiveTab('bookings'); setStatusFilter('all'); }} className="text-sm font-medium text-primary hover:underline">View All</button>
                    </div>
                    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-muted-foreground">
                          <thead className="bg-muted/50 text-xs uppercase text-foreground">
                            <tr>
                              <th className="px-6 py-4 font-semibold">Patient</th>
                              <th className="px-6 py-4 font-semibold">Treatment</th>
                              <th className="px-6 py-4 font-semibold">Date & Time</th>
                              <th className="px-6 py-4 font-semibold">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/50">
                            {appointments.slice(0, 5).map(appt => (
                              <tr key={appt.id} className="hover:bg-muted/30">
                                <td className="px-6 py-4 font-medium text-foreground">{appt.patient_name}</td>
                                <td className="px-6 py-4">{appt.treatment}</td>
                                <td className="px-6 py-4">{new Date(appt.appointment_date).toLocaleDateString()} at {appt.preferred_time.split(' ')[0]}</td>
                                <td className="px-6 py-4">{getStatusBadge(appt.status)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* All Bookings Tab */}
              {activeTab === 'bookings' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6">
                  {/* Toolbar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input 
                          type="text" 
                          placeholder="Search patient, ID, email..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9 pr-4 py-2 w-full sm:w-64 rounded-xl border border-border/60 bg-card text-sm outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div className="relative hidden sm:block">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <select 
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="pl-9 pr-8 py-2 rounded-xl border border-border/60 bg-card text-sm outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                        >
                          <option value="all">All Statuses</option>
                          <option value="pending">Pending</option>
                          <option value="approved">Approved</option>
                          <option value="completed">Completed</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {statusFilter !== 'all' || searchQuery !== '' ? (
                        <button onClick={() => { setStatusFilter('all'); setSearchQuery(''); }} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                          Reset
                        </button>
                      ) : null}
                      <button onClick={handleExportCSV} className="flex items-center gap-2 rounded-xl border border-border/60 bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                        <Download className="h-4 w-4" /> Export
                      </button>
                      <button onClick={() => fetchAppointments(true)} disabled={refreshing} className="flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors disabled:opacity-50">
                        <RefreshCcw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
                      </button>
                    </div>
                  </div>

                  {/* Responsive Data View */}
                  {filteredAppointments.length === 0 ? (
                    <div className="rounded-2xl border border-border/60 bg-card p-12 text-center text-muted-foreground">
                      No bookings found matching your filters.
                    </div>
                  ) : (
                    <>
                      {/* Mobile Cards View (Hidden on md+) */}
                      <div className="grid grid-cols-1 gap-4 md:hidden">
                        {filteredAppointments.map(appt => (
                          <div key={appt.id} className="rounded-2xl border border-border/60 bg-card p-5 space-y-4 shadow-sm">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-muted-foreground">#{appt.id.split('-')[0]}</span>
                              {getStatusBadge(appt.status)}
                            </div>
                            
                            <div>
                              <h4 className="font-display font-bold text-foreground">{appt.patient_name}</h4>
                              <p className="text-sm text-muted-foreground mt-1">{appt.treatment}</p>
                            </div>
                            
                            <div className="flex items-center justify-between text-sm">
                              <div className="text-foreground">{new Date(appt.appointment_date).toLocaleDateString()}</div>
                              <div className="text-muted-foreground">{appt.preferred_time.split(' ')[0]}</div>
                            </div>

                            <div className="flex items-center gap-2 border-t border-border/60 pt-4 mt-2">
                              <button onClick={() => { setViewBooking(appt); setIsEditMode(false); }} className="flex-1 rounded-lg bg-muted/50 py-2 text-sm font-medium hover:bg-muted" title="View Details">
                                View
                              </button>
                              <button onClick={() => { setViewBooking(appt); setIsEditMode(true); setEditFormData(appt); }} className="rounded-lg bg-muted/50 p-2 hover:bg-muted" title="Edit Booking">
                                <Edit3 className="h-4 w-4" />
                              </button>
                              {appt.status === 'pending' && (
                                <>
                                  <button onClick={() => handleStatusChange(appt.id, 'approved')} className="rounded-lg bg-green-500/10 p-2 text-green-500 hover:bg-green-500/20" title="Approve">
                                    <CheckCircle2 className="h-4 w-4" />
                                  </button>
                                  <button onClick={() => handleStatusChange(appt.id, 'rejected')} className="rounded-lg bg-red-500/10 p-2 text-red-500 hover:bg-red-500/20" title="Reject">
                                    <XCircle className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                              {appt.status === 'approved' && (
                                <button onClick={() => handleStatusChange(appt.id, 'completed')} className="rounded-lg bg-blue-500/10 p-2 text-blue-500 hover:bg-blue-500/20" title="Mark Completed">
                                  <Activity className="h-4 w-4" />
                                </button>
                              )}
                              <button onClick={() => setDeleteModalId(appt.id)} className="rounded-lg bg-red-500/10 p-2 text-red-500 hover:bg-red-500/20" title="Delete">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Desktop Table View (Hidden on mobile) */}
                      <div className="hidden md:block rounded-2xl border border-border/60 bg-card overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-sm text-muted-foreground">
                            <thead className="bg-muted/50 text-xs uppercase text-foreground">
                              <tr>
                                <th className="px-6 py-4 font-semibold">ID</th>
                                <th className="px-6 py-4 font-semibold">Patient</th>
                                <th className="px-6 py-4 font-semibold">Treatment</th>
                                <th className="px-6 py-4 font-semibold">Schedule</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border/50">
                              {filteredAppointments.map(appt => (
                                <tr key={appt.id} className="hover:bg-muted/30">
                                  <td className="px-6 py-4 font-mono text-xs">{appt.id.split('-')[0]}</td>
                                  <td className="px-6 py-4 font-medium text-foreground">{appt.patient_name}</td>
                                  <td className="px-6 py-4">{appt.treatment}</td>
                                  <td className="px-6 py-4">
                                    <div className="text-foreground">{new Date(appt.appointment_date).toLocaleDateString()}</div>
                                    <div className="text-xs text-muted-foreground mt-0.5">{appt.preferred_time.split(' ')[0]}</div>
                                  </td>
                                  <td className="px-6 py-4">{getStatusBadge(appt.status)}</td>
                                  <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                      <button onClick={() => { setViewBooking(appt); setIsEditMode(false); }} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground" title="View Details">
                                        <Eye className="h-4 w-4" />
                                      </button>
                                      <button onClick={() => { setViewBooking(appt); setIsEditMode(true); setEditFormData(appt); }} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground" title="Edit Booking">
                                        <Edit3 className="h-4 w-4" />
                                      </button>
                                      {appt.status === 'pending' && (
                                        <>
                                          <button onClick={() => handleStatusChange(appt.id, 'approved')} className="rounded-md p-1.5 text-green-500 hover:bg-green-500/10" title="Approve">
                                            <CheckCircle2 className="h-4 w-4" />
                                          </button>
                                          <button onClick={() => handleStatusChange(appt.id, 'rejected')} className="rounded-md p-1.5 text-red-500 hover:bg-red-500/10" title="Reject">
                                            <XCircle className="h-4 w-4" />
                                          </button>
                                        </>
                                      )}
                                      {appt.status === 'approved' && (
                                        <button onClick={() => handleStatusChange(appt.id, 'completed')} className="rounded-md p-1.5 text-blue-500 hover:bg-blue-500/10" title="Mark Completed">
                                          <Activity className="h-4 w-4" />
                                        </button>
                                      )}
                                      <button onClick={() => setDeleteModalId(appt.id)} className="rounded-md p-1.5 text-red-500 hover:bg-red-500/10" title="Delete">
                                        <Trash2 className="h-4 w-4" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Create Booking Tab */}
              {activeTab === 'create' && (
                <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4">
                  <div className="rounded-[2rem] border border-border/60 bg-card p-6 shadow-sm md:p-8">
                    <form onSubmit={handleCreateSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Patient Name</label>
                          <input type="text" required value={formData.patient_name} onChange={(e) => setFormData({...formData, patient_name: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Phone Number</label>
                          <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Email Address</label>
                        <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary" />
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Treatment</label>
                          <select value={formData.treatment} onChange={(e) => setFormData({...formData, treatment: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary">
                            <option>General Consultation</option>
                            <option>Oral Surgery</option>
                            <option>Dental Implants</option>
                            <option>Maxillofacial Surgery</option>
                            <option>Cosmetic Dentistry</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">Date</label>
                          <input type="date" required value={formData.appointment_date} onChange={(e) => setFormData({...formData, appointment_date: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Preferred Time</label>
                        <select value={formData.appointment_time} onChange={(e) => setFormData({...formData, appointment_time: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary">
                          <option>Morning (9:00 AM - 12:00 PM)</option>
                          <option>Afternoon (12:00 PM - 2:00 PM)</option>
                          <option>Evening (4:30 PM - 8:30 PM)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Notes / Message</label>
                        <textarea rows={3} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full resize-none rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"></textarea>
                      </div>

                      <div className="flex items-center gap-4 pt-4">
                        <button type="submit" disabled={saving} className="btn-glow inline-flex flex-1 items-center justify-center gap-2 rounded-xl gradient-blue px-6 py-3 text-sm font-medium text-white shadow-soft disabled:opacity-70">
                          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Booking'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Patients Tab */}
              {activeTab === 'patients' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6">
                  <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm text-muted-foreground">
                        <thead className="bg-muted/50 text-xs uppercase text-foreground">
                          <tr>
                            <th className="px-6 py-4 font-semibold">Patient Name</th>
                            <th className="px-6 py-4 font-semibold">Email</th>
                            <th className="px-6 py-4 font-semibold">Phone</th>
                            <th className="px-6 py-4 font-semibold text-center">Total Visits</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                          {uniquePatients.length === 0 ? (
                            <tr>
                              <td colSpan="4" className="px-6 py-12 text-center text-muted-foreground">No patients found.</td>
                            </tr>
                          ) : (
                            uniquePatients.map((p, i) => (
                              <tr key={i} className="hover:bg-muted/30">
                                <td className="px-6 py-4 font-medium text-foreground">{p.name}</td>
                                <td className="px-6 py-4">{p.email}</td>
                                <td className="px-6 py-4">{p.phone}</td>
                                <td className="px-6 py-4 text-center">
                                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{p.totalVisits}</span>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4">
                  <div className="rounded-[2rem] border border-border/60 bg-card p-6 shadow-sm md:p-8">
                    <form onSubmit={handleSettingsSave} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Clinic Name</label>
                        <input type="text" value={settingsForm.clinicName} onChange={(e) => setSettingsForm({...settingsForm, clinicName: e.target.value})} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary" />
                      </div>
                      
                      <div className="space-y-4 border-t border-border/60 pt-6">
                        <h4 className="font-semibold text-foreground">Notification Preferences</h4>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" checked={settingsForm.emailNotifications} onChange={(e) => setSettingsForm({...settingsForm, emailNotifications: e.target.checked})} className="h-4 w-4 rounded border-border/60 text-primary focus:ring-primary/20" />
                          <span className="text-sm text-muted-foreground">Receive Email Notifications for new bookings</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" checked={settingsForm.smsNotifications} onChange={(e) => setSettingsForm({...settingsForm, smsNotifications: e.target.checked})} className="h-4 w-4 rounded border-border/60 text-primary focus:ring-primary/20" />
                          <span className="text-sm text-muted-foreground">Receive SMS Notifications</span>
                        </label>
                      </div>

                      <div className="space-y-4 border-t border-border/60 pt-6">
                        <h4 className="font-semibold text-foreground">Automation</h4>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" checked={settingsForm.autoApprove} onChange={(e) => setSettingsForm({...settingsForm, autoApprove: e.target.checked})} className="h-4 w-4 rounded border-border/60 text-primary focus:ring-primary/20" />
                          <span className="text-sm text-muted-foreground">Automatically approve all incoming bookings</span>
                        </label>
                      </div>

                      <div className="flex items-center gap-4 pt-4">
                        <button type="button" onClick={() => setActiveTab('dashboard')} className="flex-1 rounded-xl border border-border/60 bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted">Cancel</button>
                        <button type="submit" className="flex-1 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 shadow-soft flex items-center justify-center gap-2">
                          <Save className="h-4 w-4" /> Save Settings
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteModalId && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm rounded-[2rem] border border-border/60 bg-card p-6 shadow-luxe text-center animate-in zoom-in-95">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground">Delete Booking</h3>
            <p className="mt-2 text-sm text-muted-foreground">Are you sure you want to delete this booking? This action cannot be undone.</p>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setDeleteModalId(null)} className="flex-1 rounded-xl border border-border/60 bg-card py-2.5 text-sm font-semibold text-foreground hover:bg-muted">Cancel</button>
              <button onClick={confirmDelete} className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white hover:bg-red-600 shadow-soft">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* View/Edit Booking Modal */}
      {viewBooking && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-lg my-8 rounded-[2rem] border border-border/60 bg-card p-8 shadow-luxe animate-in fade-in zoom-in-95">
            <button onClick={() => { setViewBooking(null); setIsEditMode(false); }} className="absolute right-6 top-6 rounded-full bg-muted/50 p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-display text-2xl font-bold text-foreground">
                {isEditMode ? 'Edit Booking' : 'Booking Details'}
              </h2>
              {!isEditMode && (
                <button onClick={() => { setEditFormData(viewBooking); setIsEditMode(true); }} className="rounded-full bg-primary/10 p-1.5 text-primary hover:bg-primary/20 transition-colors" title="Edit">
                  <Edit3 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            {isEditMode ? (
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-foreground">Patient Name</label>
                    <input type="text" required value={editFormData.patient_name} onChange={e => setEditFormData({...editFormData, patient_name: e.target.value})} className="w-full rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-foreground">Phone</label>
                    <input type="tel" required value={editFormData.phone_number} onChange={e => setEditFormData({...editFormData, phone_number: e.target.value})} className="w-full rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Email</label>
                  <input type="email" required value={editFormData.email} onChange={e => setEditFormData({...editFormData, email: e.target.value})} className="w-full rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Treatment</label>
                  <select value={editFormData.treatment} onChange={e => setEditFormData({...editFormData, treatment: e.target.value})} className="w-full rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary">
                    <option>General Consultation</option>
                    <option>Oral Surgery</option>
                    <option>Dental Implants</option>
                    <option>Maxillofacial Surgery</option>
                    <option>Cosmetic Dentistry</option>
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-foreground">Date</label>
                    <input type="date" required value={editFormData.appointment_date} onChange={e => setEditFormData({...editFormData, appointment_date: e.target.value})} className="w-full rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-foreground">Time</label>
                    <select value={editFormData.preferred_time} onChange={e => setEditFormData({...editFormData, preferred_time: e.target.value})} className="w-full rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary">
                      <option>Morning (9:00 AM - 12:00 PM)</option>
                      <option>Afternoon (12:00 PM - 2:00 PM)</option>
                      <option>Evening (4:30 PM - 8:30 PM)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Notes</label>
                  <textarea rows={2} value={editFormData.message || ''} onChange={e => setEditFormData({...editFormData, message: e.target.value})} className="w-full resize-none rounded-lg border border-border/60 bg-background/50 px-3 py-2 text-sm text-foreground outline-none focus:border-primary"></textarea>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setIsEditMode(false)} className="flex-1 rounded-xl border border-border/60 bg-card py-2.5 text-sm font-semibold text-foreground hover:bg-muted">Cancel</button>
                  <button type="submit" className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">Save Changes</button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <div className="mt-1">{getStatusBadge(viewBooking.status)}</div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Booking ID</p>
                    <p className="font-mono text-sm font-medium text-foreground">{viewBooking.id.split('-')[0]}</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><User className="h-3 w-3" /> Patient Name</p>
                    <p className="mt-1 font-medium text-foreground">{viewBooking.patient_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><Phone className="h-3 w-3" /> Phone</p>
                    <p className="mt-1 font-medium text-foreground">{viewBooking.phone_number}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><Mail className="h-3 w-3" /> Email</p>
                    <p className="mt-1 font-medium text-foreground">{viewBooking.email}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-muted/50 p-4 space-y-4 border border-border/40">
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><Stethoscope className="h-3 w-3" /> Treatment</p>
                    <p className="mt-1 font-medium text-foreground">{viewBooking.treatment}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2"><CalendarDays className="h-3 w-3" /> Date</p>
                      <p className="mt-1 font-medium text-foreground">{new Date(viewBooking.appointment_date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2"><Clock className="h-3 w-3" /> Time</p>
                      <p className="mt-1 font-medium text-foreground">{viewBooking.preferred_time.split(' ')[0]}</p>
                    </div>
                  </div>
                </div>

                {viewBooking.message && (
                  <div>
                    <p className="text-sm text-muted-foreground">Patient Message / Notes</p>
                    <div className="mt-2 rounded-lg border border-border/40 bg-background/50 p-3 text-sm text-foreground">
                      {viewBooking.message}
                    </div>
                  </div>
                )}
                
                {viewBooking.created_by_admin && (
                  <p className="text-xs text-primary font-medium">Created manually by Admin</p>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  {viewBooking.status === 'pending' && (
                    <>
                      <button onClick={() => { handleStatusChange(viewBooking.id, 'approved'); setViewBooking(null); }} className="flex-1 rounded-xl bg-green-500/10 py-3 text-sm font-semibold text-green-500 hover:bg-green-500/20">Approve</button>
                      <button onClick={() => { handleStatusChange(viewBooking.id, 'rejected'); setViewBooking(null); }} className="flex-1 rounded-xl bg-red-500/10 py-3 text-sm font-semibold text-red-500 hover:bg-red-500/20">Reject</button>
                    </>
                  )}
                  {viewBooking.status === 'approved' && (
                    <button onClick={() => { handleStatusChange(viewBooking.id, 'completed'); setViewBooking(null); }} className="flex-1 rounded-xl bg-blue-500/10 py-3 text-sm font-semibold text-blue-500 hover:bg-blue-500/20">Mark as Completed</button>
                  )}
                  <button onClick={() => setViewBooking(null)} className="flex-1 rounded-xl border border-border/60 bg-card py-3 text-sm font-semibold text-foreground hover:bg-muted">Close</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
