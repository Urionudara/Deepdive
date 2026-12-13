import React, { useEffect, useState } from 'react';
import { X, Trash2, Plus, Minus, CheckCircle2, ShieldCheck } from 'lucide-react';
import { EXPEDITIONS } from '../data/diveData';

export interface BookingItem {
  id: string;
  title: string;
  subtitle: string;
  unitPriceAud: number;
  divers: number;
  kind: 'expedition' | 'course' | 'site';
}

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BookingItem[];
  onUpdateDivers: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onAddDefaultExpedition: (expeditionId: string) => void;
  onClearItems: () => void;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateDivers,
  onRemoveItem,
  onAddDefaultExpedition,
  onClearItems,
}) => {
  const [departureDate, setDepartureDate] = useState('2026-12-18');
  const [gearOption, setGearOption] = useState<'included' | 'own' | 'camera'>(
    'included'
  );
  const [nitroxUpgrade, setNitroxUpgrade] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [medicalAck, setMedicalAck] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalDivers = items.reduce((sum, item) => sum + item.divers, 0);
  const baseSubtotal = items.reduce(
    (sum, item) => sum + item.unitPriceAud * item.divers,
    0
  );
  const cameraSurcharge = gearOption === 'camera' ? 95 * Math.max(1, items.length) : 0;
  const nitroxSurcharge = nitroxUpgrade ? 35 * totalDivers : 0;
  const grandTotal = baseSubtotal + cameraSurcharge + nitroxSurcharge;
  const coralContribution = Math.round(grandTotal * 0.05);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setFormError('Please select at least one expedition or course to reserve.');
      return;
    }
    if (!guestName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address for boarding passes.');
      return;
    }
    if (!guestPhone.trim() || guestPhone.trim().length < 6) {
      setFormError('Please enter a valid contact phone or WhatsApp number.');
      return;
    }
    if (!medicalAck) {
      setFormError(
        'Please acknowledge the 18–24h Flying After Diving & medical screening guidelines.'
      );
      return;
    }

    setFormError('');
    const code = `DD-GBR-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmedRef(code);
    onClearItems();
  };

  const resetAndClose = () => {
    setConfirmedRef(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Expedition & Course Booking Concierge"
      className="fixed inset-0 z-50 flex justify-end bg-[#010812]/80 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#020C1B] border-l border-white/20 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-white/15 bg-[#061E38]/60">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#009999]">
              Deep Dive Concierge
            </p>
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              Reserve Your Descent
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close booking drawer"
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedRef ? (
            <div className="rounded-3xl glass-surface p-7 text-center space-y-4 my-6">
              <div className="w-12 h-12 rounded-full bg-[#009999]/20 border border-[#009999] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-[#009999]" />
              </div>
              <p className="font-mono text-xs tracking-widest uppercase text-[#009999]">
                Reservation Confirmed · {confirmedRef}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F8F9FA]">
                We Look Forward to Welcoming You Aboard
              </h3>
              <p className="text-sm text-[#F8F9FA]/80 leading-relaxed">
                A detailed Pier B Marlin Marina boarding manifest, AS 4005.1 medical form link, and hotel transfer selector have been dispatched to{' '}
                <span className="text-[#F8F9FA] font-medium">{guestEmail}</span> for{' '}
                <span className="font-mono text-[#E87A70]">{departureDate}</span>.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 px-6 py-3 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-sm font-semibold hover:bg-[#E87A70] transition-colors"
              >
                Return to Deep Dive
              </button>
            </div>
          ) : (
            <>
              {/* Selected Expeditions / Bag Items */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F8F9FA]/60">
                    Selected Itinerary ({items.length})
                  </h3>
                </div>

                {items.length === 0 ? (
                  <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-5 space-y-4">
                    <p className="text-sm text-[#F8F9FA]/75">
                      Your charter manifest is currently empty. Select a signature expedition below to begin:
                    </p>
                    <div className="space-y-2">
                      {EXPEDITIONS.slice(0, 3).map((exp) => (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => onAddDefaultExpedition(exp.id)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#061E38]/70 border border-white/10 hover:border-[#009999] text-left transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="block text-sm font-semibold text-[#F8F9FA] truncate">
                              {exp.title}
                            </span>
                            <span className="block text-xs text-[#F8F9FA]/60">
                              {exp.depthRange} · {exp.duration}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#E87A70] shrink-0 tabular-nums">
                            + A${exp.priceAud}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-white/[0.05] border border-white/15 p-4 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <h4 className="font-display text-sm font-semibold text-[#F8F9FA] truncate">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#F8F9FA]/60 mt-0.5 truncate">
                            {item.subtitle}
                          </p>
                          <p className="font-mono text-xs text-[#009999] mt-1 tabular-nums">
                            A${item.unitPriceAud.toLocaleString('en-AU')} per diver
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateDivers(item.id, -1)}
                            aria-label={`Decrease divers for ${item.title}`}
                            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-sm font-semibold w-6 text-center tabular-nums">
                            {item.divers}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateDivers(item.id, 1)}
                            aria-label={`Increase divers for ${item.title}`}
                            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#F8F9FA] hover:bg-white/10"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="ml-1 w-8 h-8 rounded-full text-[#F8F9FA]/50 hover:text-[#E87A70] flex items-center justify-center"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Charter Options */}
              <form id="booking-form" onSubmit={handleConfirm} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#F8F9FA]/70 mb-1.5"
                    >
                      Preferred Departure Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/20 text-sm text-[#F8F9FA] focus:outline-none focus:border-[#009999]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gear-suite"
                      className="block text-xs font-medium text-[#F8F9FA]/70 mb-1.5"
                    >
                      Equipment Configuration
                    </label>
                    <select
                      id="gear-suite"
                      value={gearOption}
                      onChange={(e) =>
                        setGearOption(e.target.value as 'included' | 'own' | 'camera')
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#061E38] border border-white/20 text-sm text-[#F8F9FA] focus:outline-none focus:border-[#009999]"
                    >
                      <option value="included">Full Apeks &amp; Scubapro Suite (Included)</option>
                      <option value="own">Bringing Own DIN/Yoke Gear</option>
                      <option value="camera">Suite + Underwater Housing (+A$95)</option>
                    </select>
                  </div>
                </div>

                {/* Nitrox Toggle */}
                <label className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-white/[0.04] border border-white/15 cursor-pointer">
                  <div>
                    <span className="block text-sm font-medium text-[#F8F9FA]">
                      Enriched Air Nitrox 32% Fills
                    </span>
                    <span className="block text-xs text-[#F8F9FA]/60">
                      Extended bottom times for certified Nitrox divers (+A$35/diver)
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={nitroxUpgrade}
                    onChange={(e) => setNitroxUpgrade(e.target.checked)}
                    className="w-4 h-4 accent-[#009999]"
                  />
                </label>

                {/* Guest Details */}
                <div className="space-y-3 pt-2 border-t border-white/15">
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F8F9FA]/60">
                    Lead Diver Contact
                  </h3>
                  <input
                    type="text"
                    placeholder="Full Name"
                    aria-label="Full Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/20 text-sm text-[#F8F9FA] placeholder:text-[#F8F9FA]/45 focus:outline-none focus:border-[#009999]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      placeholder="Email Address"
                      aria-label="Email Address"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/20 text-sm text-[#F8F9FA] placeholder:text-[#F8F9FA]/45 focus:outline-none focus:border-[#009999]"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp (+61...)"
                      aria-label="Phone or WhatsApp number"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/20 text-sm text-[#F8F9FA] placeholder:text-[#F8F9FA]/45 focus:outline-none focus:border-[#009999]"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#F8F9FA]/75 leading-relaxed cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={medicalAck}
                      onChange={(e) => setMedicalAck(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#009999] shrink-0"
                    />
                    <span>
                      I acknowledge the 18–24 hour Flying After Diving surface interval and standard Australian diver medical requirements.
                    </span>
                  </label>
                </div>

                {formError && (
                  <p className="text-xs text-[#E87A70] font-medium">{formError}</p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Sticky Footer Summary */}
        {!confirmedRef && (
          <div className="p-6 border-t border-white/15 bg-[#010812]/90 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#F8F9FA]/70">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#009999]" />
                <span>Includes 5% Coral Restoration Contribution (A${coralContribution})</span>
              </span>
              <span className="tabular-nums">{totalDivers} Diver{totalDivers === 1 ? '' : 's'}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-[#F8F9FA]/55">Estimated Total</span>
                <span className="font-display text-2xl font-bold text-[#F8F9FA] tabular-nums">
                  A${grandTotal.toLocaleString('en-AU')}
                </span>
              </div>
              <button
                type="submit"
                form="booking-form"
                className="px-7 py-3.5 rounded-full bg-[#F8F9FA] text-[#020C1B] font-display text-sm font-semibold hover:bg-[#E87A70] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009999]"
              >
                Confirm Reservation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
