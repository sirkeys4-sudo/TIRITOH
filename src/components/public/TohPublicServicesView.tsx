import React, { useState } from 'react';
import { MonetizationServiceItem } from '../../types/toh';
import { 
  FileText, 
  Linkedin, 
  PenTool, 
  Video, 
  Award, 
  Globe2, 
  Zap, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Send,
  Check,
  PhoneCall
} from 'lucide-react';

interface TohPublicServicesViewProps {
  catalog: MonetizationServiceItem[];
  onBookService: (serviceName: string, studentName: string, email: string, phone: string, notes: string) => void;
  preSelectedService?: string;
}

export const TohPublicServicesView: React.FC<TohPublicServicesViewProps> = ({
  catalog,
  onBookService,
  preSelectedService
}) => {
  const [selectedService, setSelectedService] = useState<string>(preSelectedService || 'CV Optimisation & ATS Alignment');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [targetGoal, setTargetGoal] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleOpenBooking = (serviceName: string) => {
    setSelectedService(serviceName);
    setBookingSuccess(false);
    setBookingModalOpen(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName || !candidateEmail || !candidatePhone) return;

    onBookService(selectedService, candidateName, candidateEmail, candidatePhone, targetGoal);
    setBookingSuccess(true);
  };

  const getServiceIcon = (name: string) => {
    if (name.includes('CV')) return FileText;
    if (name.includes('LinkedIn')) return Linkedin;
    if (name.includes('Statement') || name.includes('SOP')) return PenTool;
    if (name.includes('Mock') || name.includes('Interview')) return Video;
    if (name.includes('Scholarship')) return Award;
    if (name.includes('Visa') || name.includes('Global')) return Globe2;
    if (name.includes('Fast-Track')) return Zap;
    return Layers;
  };

  return (
    <div id="public-services-view" className="max-w-6xl mx-auto space-y-12 pb-16">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>TRANSPARENT VALUE-BASED RATE CARD • 2026 INTAKE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Professional Application & Dossier Services
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
          High-yield, transparent preparation services designed to turn ordinary student resumes into Harvard/Oxford-caliber application packets with guaranteed ATS pass rates.
        </p>
      </div>

      {/* Featured Service: ₦12,000 CV Optimization */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 text-white p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-black">
              ⭐ MOST POPULAR • 48-HOUR GUARANTEE
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">
              CV Optimization & ATS Alignment (₦12,000)
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              A complete structural teardown and rebuild of your curriculum vitae into the internationally accepted single-page Harvard/Oxford standard. We replace vague descriptions with metric-dense, quantifiable achievements (e.g. <em>"Engineered backend scaling by 40%"</em>) and tune keyword density to surpass 80%+ on enterprise Applicant Tracking Systems (Workday, Greenhouse, Taleo).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Single-page Oxford/Harvard layout</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>80%+ ATS parseability score</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Metric-driven bullet copywriting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Editable Word (.docx) & PDF output</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center space-y-4 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-xs text-sky-200 font-bold uppercase tracking-wider">Fixed Price</span>
              <div className="text-3xl sm:text-4xl font-black text-white">₦12,000</div>
              <span className="text-xs text-slate-300 block">Turnaround: 48 business hours</span>
            </div>

            <button
              onClick={() => handleOpenBooking('CV Optimisation & ATS Alignment')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 active:scale-98 transition-all"
            >
              Book CV Overhaul Now
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">All Preparation & Application Packages</h2>
          <span className="text-xs text-slate-500 font-medium">Clear, upfront rates with no hidden fees</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {catalog.map(service => {
            const Icon = getServiceIcon(service.name);
            const isCV = service.name.includes('CV');
            return (
              <div
                key={service.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-md ${
                  isCV ? 'border-sky-300 ring-2 ring-sky-500/10' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="p-2.5 rounded-xl bg-slate-100 text-slate-800">
                      <Icon className="w-5 h-5 text-sky-600" />
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-black text-xs">
                      {service.priceFormatted}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {service.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium pt-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Est. Turnaround: {service.estimatedTurnaround}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    onClick={() => handleOpenBooking(service.name)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Book Package</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Value Bundle Showcase */}
      <div className="bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 rounded-2xl p-6 border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 max-w-xl">
          <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider">All-in-One Package</span>
          <h3 className="text-lg font-bold text-slate-900">Comprehensive Global Application Dossier (₦55,000)</h3>
          <p className="text-xs text-slate-600">
            Includes CV Optimization (₦12k) + Statement of Purpose Master Drafting (₦25k) + LinkedIn Engineering (₦18k) + 1 Mock Panel Simulation (₦20k) at <strong>₦55,000</strong> (Save ₦20,000).
          </p>
        </div>

        <button
          onClick={() => handleOpenBooking('Comprehensive Global Application Dossier')}
          className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 active:scale-98 transition-all shrink-0"
        >
          Book Full Bundle (₦55,000)
        </button>
      </div>

      {/* BOOKING MODAL */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            {bookingSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Booking Request Received!</h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong>{candidateName}</strong>. Our admissions concierge has reserved your slot for <strong>{selectedService}</strong>. You will receive payment details and dossier upload instructions via WhatsApp/Email within 2 business hours.
                </p>
                <div className="pt-3">
                  <button
                    onClick={() => setBookingModalOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Direct Reservation</span>
                    <h3 className="text-lg font-bold text-slate-900">Book Preparation Service</h3>
                    <p className="text-xs text-sky-600 font-semibold">{selectedService}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(false)}
                    className="text-slate-400 hover:text-slate-600 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Select Service Package:</label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-800 focus:outline-none"
                    >
                      {catalog.map(s => (
                        <option key={s.id} value={s.name}>
                          {s.name} ({s.priceFormatted})
                        </option>
                      ))}
                      <option value="Comprehensive Global Application Dossier">
                        Comprehensive Full Bundle (₦55,000)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Emmanuel Okonkwo"
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. emmanuel@gmail.com"
                        value={candidateEmail}
                        onChange={(e) => setCandidateEmail(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">WhatsApp / Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +234 812 345 6789"
                        value={candidatePhone}
                        onChange={(e) => setCandidatePhone(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Target Scholarship, Job, or University Goal (Optional):</label>
                    <input
                      type="text"
                      placeholder="e.g. Erasmus Mundus, Mastercard Oxford, Google Software Internship"
                      value={targetGoal}
                      onChange={(e) => setTargetGoal(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-800 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>No upfront payment required to submit request. We will review your current files first.</span>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 active:scale-98 transition-all"
                  >
                    Confirm Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
