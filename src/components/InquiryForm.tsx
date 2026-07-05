import React, { useState } from 'react';
import { Property, Inquiry } from '../types';
import { X, ShieldCheck, Mail, Phone, MapPin, DollarSign, Send, Landmark, Calendar, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../translations';

interface InquiryFormProps {
  lang: 'en' | 'fr';
  property?: Property | null;
  onClose: () => void;
  onSubmitSuccess: (inquiry: Inquiry) => void;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({ lang, property, onClose, onSubmitSuccess }) => {
  const t = TRANSLATIONS[lang];

  const defaultMessage = property
    ? lang === 'fr'
      ? `Je souhaite recevoir un dossier privé hors marché concernant le bien "${property.titleFr || property.title}" situé à ${property.locationFr || property.location}.`
      : `I would like to receive an off-market private brief regarding the "${property.title}" in ${property.location}.`
    : '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '€5M - €10M',
    locationPreference: property 
      ? (lang === 'fr' && property.locationFr ? property.locationFr : property.location) 
      : (lang === 'fr' ? 'Bruxelles, Belgique' : 'Brussels, Belgium'),
    message: defaultMessage,
    consent: false
  });

  const [loading, setLoading] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<Inquiry | null>(null);

  const budgets = ['€1M - €5M', '€5M - €10M', '€10M - €25M', '€25M - €50M', '€50M+'];
  
  const locationsEn = [
    'Knokke-Heist, Belgium',
    'Brussels, Belgium',
    'Zurich & Alps',
    'Milan & Lake Como',
    'Amalfi Coast',
    'New York City',
    'Maldives Atolls'
  ];

  const locationsFr = [
    'Knokke-Heist, Belgique',
    'Bruxelles, Belgique',
    'Zurich & les Alpes',
    'Milan & Lac de Côme',
    'Côte Amalfitaine',
    'New York',
    'Atolls des Maldives'
  ];

  const locations = lang === 'fr' ? locationsFr : locationsEn;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.consent) {
      return;
    }

    setLoading(true);

    // Simulate an elite server processing time
    setTimeout(() => {
      const refCode = `VL-${Math.floor(10000 + Math.random() * 90000)}`;
      const newInquiry: Inquiry = {
        id: `inq-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        propertyId: property?.id,
        propertyTitle: lang === 'fr' && property?.titleFr ? property.titleFr : property?.title,
        budget: formData.budget,
        locationPreference: formData.locationPreference,
        message: formData.message,
        timestamp: new Date().toLocaleDateString(lang === 'fr' ? 'fr-BE' : 'en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'Pending Assignment',
        referenceCode: refCode
      };

      // Add to local storage submissions history
      const existing = localStorage.getItem('velora_inquiries');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(newInquiry);
      localStorage.setItem('velora_inquiries', JSON.stringify(list));

      setLoading(false);
      setSubmittedInquiry(newInquiry);
      onSubmitSuccess(newInquiry);
    }, 1500);
  };

  const displayPropertyTitle = property 
    ? (lang === 'fr' && property.titleFr ? property.titleFr : property.title) 
    : '';
  const displayPropertyLocation = property 
    ? (lang === 'fr' && property.locationFr ? property.locationFr : property.location) 
    : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/95 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
        className="bg-neutral-950 border border-neutral-800 max-w-2xl w-full max-h-[92vh] overflow-y-auto relative z-10 p-6 sm:p-10 font-geist animate-fade-in"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-neutral-400 hover:text-white transition-colors z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <AnimatePresence mode="wait">
          {!submittedInquiry ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Form Title */}
              <div>
                <span className="text-[10px] tracking-[0.3em] text-amber-500 uppercase block mb-2 font-semibold">
                  {t.discreetAdvisory}
                </span>
                <h3 className="text-2xl sm:text-3xl font-haboro text-white tracking-tight uppercase">
                  {property ? t.requestBriefing : t.initiateLiaison}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm font-light mt-2 leading-relaxed">
                  {property ? t.briefingDesc : t.liaisonDesc}
                </p>
              </div>

              {/* Selected Property preview if applicable */}
              {property && (
                <div className="bg-neutral-900/60 border border-neutral-900 p-4 flex items-center gap-4">
                  <img
                    src={property.imageUrl}
                    alt={displayPropertyTitle}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover border border-neutral-800"
                  />
                  <div>
                    <span className="text-[9px] text-amber-500 tracking-wider uppercase block">{property.category}</span>
                    <h4 className="text-sm font-haboro text-white font-medium">{displayPropertyTitle}</h4>
                    <p className="text-neutral-400 text-xs">{displayPropertyLocation} • {property.price}</p>
                  </div>
                </div>
              )}

              {/* Personal Details fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] tracking-widest text-neutral-400 uppercase font-semibold mb-2 block">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'fr' ? 'ex. Alexander Sterling' : 'e.g., Alexander Sterling'}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-900/60 border border-neutral-900 focus:border-amber-500/50 p-3.5 text-xs text-white outline-none rounded-none transition-all font-light"
                  />
                </div>

                <div>
                  <label className="text-[9px] tracking-widest text-neutral-400 uppercase font-semibold mb-2 block">
                    {t.securedEmail}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder={lang === 'fr' ? 'ex. sterling@coffre-mail.be' : 'e.g., sterling@vaultmail.com'}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-900/60 border border-neutral-900 focus:border-amber-500/50 p-3.5 text-xs text-white outline-none rounded-none transition-all font-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] tracking-widest text-neutral-400 uppercase font-semibold mb-2 block">
                    {t.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={lang === 'fr' ? 'ex. +32 2 555 01 99' : 'e.g., +44 20 7946 0958'}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-neutral-900/60 border border-neutral-900 focus:border-amber-500/50 p-3.5 text-xs text-white outline-none rounded-none transition-all font-light"
                  />
                </div>

                {/* Investment Budget */}
                <div>
                  <label className="text-[9px] tracking-widest text-neutral-400 uppercase font-semibold mb-2 block">
                    {t.budgetCap}
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-neutral-900/60 border border-neutral-900 focus:border-amber-500/50 p-3.5 text-xs text-white outline-none rounded-none transition-all font-light cursor-pointer"
                  >
                    {budgets.map((b) => (
                      <option key={b} value={b} className="bg-neutral-950 text-white">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preference Selection */}
              <div>
                <label className="text-[9px] tracking-widest text-neutral-400 uppercase font-semibold mb-2 block">
                  {t.geoPref}
                </label>
                <select
                  value={formData.locationPreference}
                  onChange={(e) => setFormData({ ...formData, locationPreference: e.target.value })}
                  className="w-full bg-neutral-900/60 border border-neutral-900 focus:border-amber-500/50 p-3.5 text-xs text-white outline-none rounded-none transition-all font-light cursor-pointer font-sans"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc} className="bg-neutral-950 text-white font-sans">
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Private Message */}
              <div>
                <label className="text-[9px] tracking-widest text-neutral-400 uppercase font-semibold mb-2 block">
                  {t.specifications}
                </label>
                <textarea
                  rows={4}
                  placeholder={t.specificationsPlaceholder}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-neutral-900/60 border border-neutral-900 focus:border-amber-500/50 p-3.5 text-xs text-white outline-none rounded-none transition-all font-light resize-none leading-relaxed"
                />
              </div>

              {/* Consent check */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  id="consent"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-1 accent-amber-500 scale-105 cursor-pointer"
                />
                <label htmlFor="consent" className="text-[10px] text-neutral-400 leading-relaxed font-light cursor-pointer">
                  {t.consentText}
                </label>
              </div>

              {/* Submission button */}
              <button
                type="submit"
                disabled={loading || !formData.consent}
                className={`w-full py-4 text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center gap-2 rounded-none cursor-pointer ${
                  loading
                    ? 'bg-neutral-800 text-neutral-500 cursor-wait'
                    : formData.consent
                    ? 'bg-amber-500 text-black hover:bg-amber-400'
                    : 'bg-neutral-900 text-neutral-600 cursor-not-allowed border border-neutral-900'
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-neutral-500" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{t.transmitting}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{t.transmit}</span>
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6 animate-fade-in"
            >
              <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto rounded-full">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[10px] tracking-[0.3em] text-amber-500 uppercase block mb-1 font-semibold">
                  {t.successTitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-haboro text-white uppercase">
                  {t.successSubtitle}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm font-light mt-3 max-w-md mx-auto leading-relaxed">
                  {t.successBody}
                </p>
              </div>

              {/* Inquiry Receipt */}
              <div className="bg-neutral-900/60 border border-neutral-900 max-w-md mx-auto p-5 text-left font-mono space-y-3">
                <div className="text-[10px] text-amber-500 tracking-widest border-b border-neutral-800 pb-2 flex justify-between">
                  <span>{t.receiptTitle}</span>
                  <span>{t.receiptConfidential}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-1 text-[11px] text-neutral-300">
                  <span className="text-neutral-500">{t.refCode}:</span>
                  <span className="text-amber-500 text-right font-semibold">{submittedInquiry.referenceCode}</span>
                  
                  <span className="text-neutral-500">{t.clientLabel}:</span>
                  <span className="text-right truncate">{submittedInquiry.name}</span>

                  <span className="text-neutral-500">{t.budgetLabel}:</span>
                  <span className="text-right">{submittedInquiry.budget}</span>

                  {submittedInquiry.propertyTitle && (
                    <>
                      <span className="text-neutral-500">{t.assetSpec}:</span>
                      <span className="text-right truncate text-white">{submittedInquiry.propertyTitle}</span>
                    </>
                  )}

                  <span className="text-neutral-500">{t.statusLabel}:</span>
                  <span className="text-right text-amber-500 font-semibold">{lang === 'fr' ? 'En attente d\'attribution' : submittedInquiry.status}</span>

                  <span className="text-neutral-500">{t.datetimeLabel}:</span>
                  <span className="text-right text-[10px]">{submittedInquiry.timestamp}</span>
                </div>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs tracking-widest uppercase transition-all rounded-none cursor-pointer"
                >
                  {t.exitPortal}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
