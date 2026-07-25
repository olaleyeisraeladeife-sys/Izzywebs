import React, { useState } from 'react';
import { SERVICES, INITIAL_AVAILABLE_TIME_SLOTS } from '../data/portfolioData';
import { Booking, Service } from '../types';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Mail,
  Building,
  DollarSign,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  Video,
  Download,
  CalendarPlus,
  Sparkles,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface BookingServiceProps {
  preselectedServiceId?: string | null;
  prefilledNotes?: string | null;
  estimatorDetails?: Booking['estimatorDetails'];
  onBookingComplete: (newBooking: Booking) => void;
  onClose?: () => void;
}

export const BookingService: React.FC<BookingServiceProps> = ({
  preselectedServiceId,
  prefilledNotes,
  estimatorDetails,
  onBookingComplete,
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [selectedService, setSelectedService] = useState<Service>(() => {
    if (preselectedServiceId) {
      const found = SERVICES.find((s) => s.id === preselectedServiceId);
      if (found) return found;
    }
    return SERVICES[0];
  });

  // Date selection (default to tomorrow or first available business day)
  const getInitialDateStr = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    if (today.getDay() === 0) today.setDate(today.getDate() + 1); // Skip Sunday
    return today.toISOString().split('T')[0];
  };

  const [selectedDateStr, setSelectedDateStr] = useState<string>(getInitialDateStr);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:30 AM');

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [budgetRange, setBudgetRange] = useState('$5,000 - $10,000');
  const [timeline, setTimeline] = useState('Within 1 Month');
  const [projectDetails, setProjectDetails] = useState(prefilledNotes || '');
  const [meetingPlatform, setMeetingPlatform] = useState<'google_meet' | 'zoom' | 'phone'>('google_meet');

  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Generate date options for the next 14 days
  const getDateOptions = () => {
    const options = [];
    const curr = new Date();
    for (let i = 1; i <= 14; i++) {
      const d = new Date();
      d.setDate(curr.getDate() + i);
      // skip weekends for business call booking
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        options.push({
          dateStr: d.toISOString().split('T')[0],
          dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
          dayNum: d.getDate(),
          monthName: d.toLocaleDateString('en-US', { month: 'short' }),
        });
      }
    }
    return options;
  };

  const dateOptions = getDateOptions();

  const handleNextToStep3 = () => {
    if (!selectedDateStr || !selectedTimeSlot) {
      setErrorMsg('Please select a date and time slot.');
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !projectDetails.trim()) {
      setErrorMsg('Please complete all required fields (Name, Email, and Project Details).');
      return;
    }

    const refCode = `IZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      referenceCode: refCode,
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      servicePrice: selectedService.price,
      serviceDuration: selectedService.duration,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      companyName: companyName.trim() || undefined,
      budgetRange,
      timeline,
      projectDetails: projectDetails.trim(),
      meetingPlatform,
      dateStr: selectedDateStr,
      timeSlot: selectedTimeSlot,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      estimatorDetails,
    };

    setCompletedBooking(newBooking);
    onBookingComplete(newBooking);
    setStep(4);
  };

  // Helper to generate iCal (.ics) file download
  const downloadIcsFile = () => {
    if (!completedBooking) return;
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Israel izzywebs Design//Booking Calendar//EN
BEGIN:VEVENT
SUMMARY:${completedBooking.serviceTitle} with Israel (izzywebs)
DESCRIPTION:${completedBooking.projectDetails}
LOCATION:${completedBooking.meetingPlatform === 'google_meet' ? 'Google Meet (Link sent via email)' : 'Video Call'}
DTSTART:${completedBooking.dateStr.replace(/-/g, '')}T100000Z
DTEND:${completedBooking.dateStr.replace(/-/g, '')}T103000Z
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Israel_izzywebs_Consultation_${completedBooking.referenceCode}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const googleCalendarUrl = completedBooking
    ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        `${completedBooking.serviceTitle} with Israel (izzywebs)`
      )}&details=${encodeURIComponent(
        `Consultation Ref: ${completedBooking.referenceCode}\nNotes: ${completedBooking.projectDetails}`
      )}&location=${encodeURIComponent('Google Meet')}&dates=${completedBooking.dateStr.replace(/-/g, '')}T100000Z/${completedBooking.dateStr.replace(/-/g, '')}T103000Z`
    : '#';

  return (
    <div id="booking" className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-10 overflow-hidden">
        
        {/* Background Ambient */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Modal Button if rendered inside a modal */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header & Step Tracker */}
        <div className="space-y-6 pb-6 border-b border-slate-800">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
              <CalendarIcon className="w-3.5 h-3.5" /> Interactive Booking Service
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Schedule Your Strategy Call
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Select your service, pick an available calendar time slot, and tell me about your project vision.
            </p>
          </div>

          {/* Stepper Indicator */}
          <div className="grid grid-cols-4 gap-2 text-xs font-medium">
            <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${step >= 1 ? 'bg-slate-800 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
              <span className="w-5 h-5 rounded-full bg-slate-950 border border-current flex items-center justify-center font-bold text-[10px]">1</span>
              <span className="hidden sm:inline">Service</span>
            </div>
            <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${step >= 2 ? 'bg-slate-800 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
              <span className="w-5 h-5 rounded-full bg-slate-950 border border-current flex items-center justify-center font-bold text-[10px]">2</span>
              <span className="hidden sm:inline">Date & Time</span>
            </div>
            <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${step >= 3 ? 'bg-slate-800 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
              <span className="w-5 h-5 rounded-full bg-slate-950 border border-current flex items-center justify-center font-bold text-[10px]">3</span>
              <span className="hidden sm:inline">Project Details</span>
            </div>
            <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${step === 4 ? 'bg-slate-800 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
              <span className="w-5 h-5 rounded-full bg-slate-950 border border-current flex items-center justify-center font-bold text-[10px]">4</span>
              <span className="hidden sm:inline">Confirmed</span>
            </div>
          </div>
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="py-6 space-y-6 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Step 1: Choose Your Consultation Service
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICES.map((serv) => {
                const isSelected = selectedService.id === serv.id;
                return (
                  <div
                    key={serv.id}
                    onClick={() => setSelectedService(serv)}
                    className={`relative p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-800/90 border-emerald-500 ring-2 ring-emerald-500/20 shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {serv.popular && (
                      <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                        Most Popular
                      </span>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-base font-bold text-slate-100">{serv.title}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{serv.description}</p>

                      <div className="flex items-center gap-3 pt-2 text-xs font-semibold">
                        <span className="text-emerald-400">{serv.price}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {serv.duration}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-1.5 text-xs text-slate-300">
                      {serv.includes.slice(0, 3).map((inc, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-slate-950 font-bold text-xs shadow-lg hover:opacity-95 transition-all cursor-pointer"
              >
                Continue to Calendar <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Picker */}
        {step === 2 && (
          <div className="py-6 space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                Step 2: Pick Date & Time Slot
              </h3>
              <span className="text-xs text-emerald-400 font-semibold bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
                {selectedService.title} ({selectedService.duration})
              </span>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" /> {errorMsg}
              </div>
            )}

            {/* Date Options Horizontal Scroll */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">
                Select Consultation Date (Next 14 Days)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {dateOptions.map((item) => {
                  const isSelected = selectedDateStr === item.dateStr;
                  return (
                    <button
                      key={item.dateStr}
                      type="button"
                      onClick={() => setSelectedDateStr(item.dateStr)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                        isSelected
                          ? 'bg-slate-800 border-emerald-500 ring-2 ring-emerald-500/20 text-slate-100 shadow-md'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <span className="text-[10px] uppercase font-bold text-slate-400">{item.dayName}</span>
                      <span className="text-lg font-extrabold text-slate-100">{item.dayNum}</span>
                      <span className="text-[10px] text-slate-500">{item.monthName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Options */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <label className="text-xs font-semibold text-slate-300 block flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" /> Available Time Slots (Pacific Time / PST)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {INITIAL_AVAILABLE_TIME_SLOTS.map((slot) => {
                  const isSelected = selectedTimeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-emerald-950/90 border-emerald-500 text-emerald-300 shadow-md'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <span>{slot}</span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-800">
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-1 text-slate-400 hover:text-slate-200 text-xs font-medium cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Service
              </button>

              <button
                onClick={handleNextToStep3}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-slate-950 font-bold text-xs shadow-lg hover:opacity-95 transition-all cursor-pointer"
              >
                Next: Project Details <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Client Form & Requirements */}
        {step === 3 && (
          <form onSubmit={handleSubmitBooking} className="py-6 space-y-6 animate-fadeIn">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Step 3: Tell Me About Your Project & Vision
            </h3>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" /> {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-400" /> Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" /> Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. sarah@startup.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Company */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-emerald-400" /> Company / Startup Name (Optional)
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Acme Tech Labs"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Budget Range */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Estimated Budget Range
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="Under $3,500">Under $3,500</option>
                  <option value="$3,500 - $7,500">$3,500 - $7,500</option>
                  <option value="$7,500 - $15,000">$7,500 - $15,000</option>
                  <option value="$15,000+">$15,000+</option>
                </select>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Target Launch Timeline</label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="ASAP (Urgent 1-2 Weeks)">ASAP (Urgent 1-2 Weeks)</option>
                <option value="Within 1 Month">Within 1 Month</option>
                <option value="2-3 Months Out">2-3 Months Out</option>
                <option value="Flexible / Exploring">Flexible / Exploring Options</option>
              </select>
            </div>

            {/* Meeting Platform */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-emerald-400" /> Preferred Meeting Platform
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setMeetingPlatform('google_meet')}
                  className={`p-2.5 rounded-xl border text-xs font-medium transition-colors ${
                    meetingPlatform === 'google_meet' ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Google Meet
                </button>
                <button
                  type="button"
                  onClick={() => setMeetingPlatform('zoom')}
                  className={`p-2.5 rounded-xl border text-xs font-medium transition-colors ${
                    meetingPlatform === 'zoom' ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Zoom
                </button>
                <button
                  type="button"
                  onClick={() => setMeetingPlatform('phone')}
                  className={`p-2.5 rounded-xl border text-xs font-medium transition-colors ${
                    meetingPlatform === 'phone' ? 'bg-emerald-950 border-emerald-500 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Phone Call
                </button>
              </div>
            </div>

            {/* Project Notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Project Summary & Key Requirements *
              </label>
              <textarea
                required
                rows={4}
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
                placeholder="Describe your website or app goals, target audience, preferred features, or reference websites..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-emerald-500 leading-relaxed"
              ></textarea>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex items-center gap-1 text-slate-400 hover:text-slate-200 text-xs font-medium cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Time Selection
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 text-slate-950 font-extrabold text-xs shadow-xl hover:opacity-95 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" /> Confirm & Book Consultation
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Booking Confirmation Screen */}
        {step === 4 && completedBooking && (
          <div className="py-8 space-y-6 animate-fadeIn text-center">
            
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center shadow-xl shadow-emerald-950/80">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono">
                Booking Reference Code: <strong className="text-emerald-400">{completedBooking.referenceCode}</strong>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                Consultation Confirmed!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Thank you, <strong className="text-slate-100">{completedBooking.clientName}</strong>. A calendar invite & confirmation summary has been sent to <span className="text-emerald-400 underline">{completedBooking.clientEmail}</span>, and booking details have been forwarded to <span className="text-emerald-400 font-semibold underline">olaleyeisraeladeife@gmail.com</span>.
              </p>
            </div>

            {/* Appointment Card */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-left max-w-lg mx-auto space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-300">{completedBooking.serviceTitle}</span>
                <span className="text-xs text-emerald-400 font-semibold">{completedBooking.servicePrice}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Date</span>
                  <span className="text-slate-200 font-semibold">{completedBooking.dateStr}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Time Slot</span>
                  <span className="text-slate-200 font-semibold">{completedBooking.timeSlot} (PST)</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Meeting Type</span>
                  <span className="text-slate-200 font-semibold capitalize">{completedBooking.meetingPlatform.replace('_', ' ')}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Host</span>
                  <span className="text-slate-200 font-semibold">Israel (izzywebs)</span>
                </div>
              </div>
            </div>

            {/* Calendar Export CTA buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold border border-slate-700 transition-colors"
              >
                <CalendarPlus className="w-4 h-4 text-emerald-400" />
                Add to Google Calendar
              </a>

              <button
                onClick={downloadIcsFile}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                Download .ics Calendar File
              </button>
            </div>

            <div className="pt-4 border-t border-slate-800 text-xs text-slate-500">
              Need to reschedule or make changes? You can use your reference code <strong className="text-slate-400">{completedBooking.referenceCode}</strong> in the Owner Portal or email Israel directly.
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
