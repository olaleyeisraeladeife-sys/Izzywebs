import React, { useState } from 'react';
import { Booking } from '../types';
import {
  X,
  Shield,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Calendar as CalendarIcon,
  User,
  Mail,
  Building,
  Video,
  FileText,
  Trash2,
  Filter
} from 'lucide-react';

interface AdminBookingPortalProps {
  bookings: Booking[];
  onUpdateStatus: (bookingId: string, newStatus: Booking['status']) => void;
  onDeleteBooking: (bookingId: string) => void;
  onClose: () => void;
}

export const AdminBookingPortal: React.FC<AdminBookingPortalProps> = ({
  bookings,
  onUpdateStatus,
  onDeleteBooking,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(bookings[0] || null);

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.clientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.referenceCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.companyName && b.companyName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Top Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                Booking Manager & Client Briefs
              </h2>
              <p className="text-xs text-slate-400">
                {bookings.length} Total Booked Consultations
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Controls Bar: Search & Status Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, ref code, email..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 text-xs overflow-x-auto w-full sm:w-auto">
              <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              {['all', 'confirmed', 'completed', 'cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg font-medium capitalize transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === st
                      ? 'bg-slate-800 text-emerald-400 border border-slate-700 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout: Left List, Right Detail */}
          {bookings.length === 0 ? (
            <div className="p-12 text-center bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <CalendarIcon className="w-10 h-10 text-slate-600 mx-auto" />
              <div className="text-slate-300 font-bold text-base">No Client Bookings Yet</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                When prospective clients submit a strategy call request, their appointment and project brief will appear here in real time.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Bookings List */}
              <div className="lg:col-span-5 space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {filteredBookings.map((b) => {
                  const isSelected = selectedBooking?.id === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBooking(b)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-2 ${
                        isSelected
                          ? 'bg-slate-800 border-emerald-500 shadow-md ring-1 ring-emerald-500/30'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-emerald-400">
                          {b.referenceCode}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${
                            b.status === 'confirmed'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : b.status === 'completed'
                              ? 'bg-indigo-950 text-indigo-400 border border-indigo-800'
                              : 'bg-rose-950 text-rose-400 border border-rose-800'
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <div className="text-sm font-bold text-slate-100">{b.clientName}</div>
                        <div className="text-xs text-slate-400">{b.serviceTitle}</div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-800/80">
                        <span>{b.dateStr} @ {b.timeSlot}</span>
                        <span>{b.budgetRange}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Detailed View */}
              <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                {selectedBooking ? (
                  <div className="space-y-6">
                    
                    {/* Detail Header */}
                    <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                      <div>
                        <span className="text-xs font-mono text-emerald-400 font-bold block">
                          Ref: {selectedBooking.referenceCode}
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-100">
                          {selectedBooking.clientName}
                        </h3>
                        <p className="text-xs text-slate-400">{selectedBooking.serviceTitle}</p>
                      </div>

                      {/* Status Update Dropdown */}
                      <div className="flex items-center gap-2">
                        <select
                          value={selectedBooking.status}
                          onChange={(e) => {
                            const newSt = e.target.value as Booking['status'];
                            onUpdateStatus(selectedBooking.id, newSt);
                            setSelectedBooking({ ...selectedBooking, status: newSt });
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 font-semibold focus:outline-none focus:border-emerald-500"
                        >
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        <button
                          onClick={() => {
                            onDeleteBooking(selectedBooking.id);
                            setSelectedBooking(null);
                          }}
                          className="p-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-400 border border-rose-800 transition-colors"
                          title="Delete Booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Quick Metadata */}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                        <span className="text-slate-500 flex items-center gap-1.5 text-[10px] uppercase font-bold">
                          <Mail className="w-3.5 h-3.5 text-emerald-400" /> Client Email
                        </span>
                        <a href={`mailto:${selectedBooking.clientEmail}`} className="text-slate-200 font-semibold underline block truncate">
                          {selectedBooking.clientEmail}
                        </a>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                        <span className="text-slate-500 flex items-center gap-1.5 text-[10px] uppercase font-bold">
                          <Building className="w-3.5 h-3.5 text-emerald-400" /> Company / Organization
                        </span>
                        <span className="text-slate-200 font-semibold block truncate">
                          {selectedBooking.companyName || 'N/A (Individual Founder)'}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                        <span className="text-slate-500 flex items-center gap-1.5 text-[10px] uppercase font-bold">
                          <CalendarIcon className="w-3.5 h-3.5 text-emerald-400" /> Date & Time Slot
                        </span>
                        <span className="text-slate-200 font-semibold block">
                          {selectedBooking.dateStr} at {selectedBooking.timeSlot}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 space-y-1">
                        <span className="text-slate-500 flex items-center gap-1.5 text-[10px] uppercase font-bold">
                          <Video className="w-3.5 h-3.5 text-emerald-400" /> Meeting Format
                        </span>
                        <span className="text-slate-200 font-semibold capitalize block">
                          {selectedBooking.meetingPlatform.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Project Requirements Brief */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-indigo-400" /> Client Project Brief & Scope
                      </span>
                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                        {selectedBooking.projectDetails}
                      </div>
                    </div>

                    {/* Estimator metadata if attached */}
                    {selectedBooking.estimatorDetails && (
                      <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-900/60 space-y-2 text-xs">
                        <div className="font-bold text-emerald-400">Attached Calculator Estimate</div>
                        <div className="grid grid-cols-2 gap-2 text-slate-300">
                          <div>Type: <strong>{selectedBooking.estimatorDetails.projectType}</strong></div>
                          <div>Estimated Cost: <strong>{selectedBooking.estimatorDetails.estimatedCost}</strong></div>
                          <div>Screens: <strong>{selectedBooking.estimatorDetails.screens}</strong></div>
                          <div>Timeline: <strong>{selectedBooking.estimatorDetails.estimatedTimeline}</strong></div>
                        </div>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="p-8 text-center text-slate-500 text-xs">
                    Select a client booking from the list to view complete details & update status.
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
