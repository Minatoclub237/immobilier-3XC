import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { ShieldCheck, Clock, FileText, ChevronRight, RefreshCw, Trash2, ArrowUpRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../translations';

interface PrivateInquiriesPortalProps {
  lang: 'en' | 'fr';
}

export const PrivateInquiriesPortal: React.FC<PrivateInquiriesPortalProps> = ({ lang }) => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [activeInquiry, setActiveInquiry] = useState<Inquiry | null>(null);

  const t = TRANSLATIONS[lang];

  const loadInquiries = () => {
    const data = localStorage.getItem('velora_inquiries');
    if (data) {
      try {
        setInquiries(JSON.parse(data));
      } catch (e) {
        console.error('Error parsing inquiries', e);
      }
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = inquiries.filter((inq) => inq.id !== id);
    localStorage.setItem('velora_inquiries', JSON.stringify(updated));
    setInquiries(updated);
    if (activeInquiry?.id === id) {
      setActiveInquiry(null);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#030303] text-white pt-24 pb-36 px-4 sm:px-8 md:px-16 font-geist relative">
      <div className="absolute top-20 left-0 w-80 h-80 bg-amber-500/3 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12 border-b border-neutral-900 pb-6">
          <p className="text-amber-500 text-[10px] tracking-[0.3em] uppercase font-semibold">
            {t.vaultTitle}
          </p>
          <h2 className="text-2xl sm:text-3xl font-haboro text-white mt-1 uppercase">
            {t.vaultSubtitle}
          </h2>
          <p className="text-neutral-500 text-xs font-light mt-2 max-w-xl">
            {t.vaultDesc}
          </p>
        </div>

        {inquiries.length === 0 ? (
          <div className="py-20 text-center border border-neutral-900/60 bg-neutral-950/20 max-w-xl mx-auto p-8 animate-fade-in">
            <Compass className="w-10 h-10 text-neutral-800 mx-auto mb-4" />
            <h4 className="text-sm uppercase tracking-widest font-semibold text-neutral-400">{t.noInquiriesTitle}</h4>
            <p className="text-neutral-500 text-xs font-light mt-3 leading-relaxed">
              {t.noInquiriesDesc}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            {/* List column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex justify-between items-center text-[10px] tracking-widest text-neutral-500 uppercase px-2">
                <span>{t.activeTransmissions} ({inquiries.length})</span>
                <button
                  onClick={loadInquiries}
                  className="hover:text-amber-500 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" /> {t.refresh}
                </button>
              </div>

              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    onClick={() => setActiveInquiry(inq)}
                    className={`p-4 border text-left cursor-pointer transition-all ${
                      activeInquiry?.id === inq.id
                        ? 'bg-neutral-950 border-amber-500/50 shadow-md'
                        : 'bg-neutral-950/40 border-neutral-900 hover:border-neutral-800'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono font-semibold text-amber-500">
                        {inq.referenceCode}
                      </span>
                      <span className="text-[9px] text-neutral-500 font-mono">
                        {inq.timestamp.split(',')[0]}
                      </span>
                    </div>

                    <h4 className="text-sm font-haboro text-white mt-2 truncate font-medium">
                      {inq.propertyTitle || (lang === 'fr' ? 'Liaison Privée Générale' : 'General Private Liaison')}
                    </h4>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-[10px] text-neutral-400 tracking-wider">
                          {lang === 'fr' ? 'En attente d’attribution' : inq.status}
                        </span>
                      </div>

                      <button
                        onClick={(e) => handleDelete(inq.id, e)}
                        className="text-neutral-600 hover:text-red-400 p-1 rounded transition-colors cursor-pointer"
                        title={t.deleteDossier}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Details panel column */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {activeInquiry ? (
                  <motion.div
                    key={activeInquiry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-[#080808] border border-neutral-900 p-6 sm:p-8 space-y-6"
                  >
                    {/* Header bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase bg-amber-500/5 px-2 py-1 border border-amber-500/10 font-bold">
                          {activeInquiry.referenceCode}
                        </span>
                        <h3 className="text-lg font-haboro mt-2 leading-tight">
                          {activeInquiry.propertyTitle || (lang === 'fr' ? 'Mandat d’Investissement Privé' : 'Private Investment Mandate')}
                        </h3>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] text-neutral-500 uppercase block font-semibold">{lang === 'fr' ? 'Date d’envoi' : 'Transmission Date'}</span>
                        <span className="text-xs text-neutral-300 font-mono">{activeInquiry.timestamp}</span>
                      </div>
                    </div>

                    {/* Security credentials */}
                    <div className="grid grid-cols-2 gap-4 bg-neutral-950 p-4 border border-neutral-900 font-mono text-[11px] text-neutral-300">
                      <div>
                        <p className="text-neutral-500 text-[9px] uppercase">{lang === 'fr' ? 'Déposant' : 'Registrant'}</p>
                        <p className="mt-1 font-medium truncate">{activeInquiry.name}</p>
                      </div>
                      <div>
                        <p className="text-neutral-500 text-[9px] uppercase">{lang === 'fr' ? 'E-mail Sécurisé' : 'Encrypted Email'}</p>
                        <p className="mt-1 font-medium truncate">{activeInquiry.email}</p>
                      </div>
                      <div>
                        <p className="text-neutral-500 text-[9px] uppercase">{lang === 'fr' ? 'Budget Cible' : 'Target Budget'}</p>
                        <p className="mt-1 font-medium text-amber-500 font-bold">{activeInquiry.budget}</p>
                      </div>
                      <div>
                        <p className="text-neutral-500 text-[9px] uppercase">{lang === 'fr' ? 'Coordonnées de Région' : 'Region Coordinates'}</p>
                        <p className="mt-1 font-medium truncate">{activeInquiry.locationPreference}</p>
                      </div>
                    </div>

                    {/* Original Message */}
                    <div className="space-y-2">
                      <p className="text-[9px] tracking-widest text-neutral-500 uppercase font-semibold">{lang === 'fr' ? 'MESSAGE TRANSMIS' : 'TRANSMITTED MESSAGE'}</p>
                      <div className="p-4 bg-neutral-950/60 border border-neutral-950 text-xs font-light leading-relaxed text-neutral-300">
                        "{activeInquiry.message}"
                      </div>
                    </div>

                    {/* Liaison update correspondence */}
                    <div className="space-y-3 pt-2">
                      <p className="text-[9px] tracking-widest text-amber-500 uppercase font-semibold">{t.correspondenceUpdates}</p>
                      
                      {/* Step 1 */}
                      <div className="flex gap-3 text-left">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">{t.step1Title}</span>
                            <span className="text-[9px] font-mono text-neutral-600">{t.step1Label}</span>
                          </div>
                          <p className="text-[11px] text-neutral-400 font-light mt-0.5 leading-relaxed">
                            {lang === 'fr'
                              ? `Vérification de l'identité et de l'accréditation de l'investisseur terminée avec succès. Protocoles de non-divulgation absolue activés pour le dossier de référence ${activeInquiry.referenceCode}.`
                              : `Investor identity and accreditation check completed successfully. Absolute non-disclosure protocols activated for reference dossier ${activeInquiry.referenceCode}.`}
                          </p>
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="flex gap-3 text-left border-t border-neutral-900 pt-3">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 shrink-0 animate-pulse" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-amber-500">{t.step2Title}</span>
                            <span className="text-[9px] font-mono text-neutral-500">{t.step2Label}</span>
                          </div>
                          <p className="text-[11px] text-neutral-400 font-light mt-0.5 leading-relaxed">
                            {lang === 'fr'
                              ? `La conseillère principale Eleonora Vance a été désignée pour le suivi de votre portefeuille. Préparation du dossier en cours. Appel confidentiel prévu sur votre ligne : `
                              : `Senior Private Advisor Vance has been designated for your portfolio check. Dossier preparation underway. Estimated call scheduled on line: `}
                            <span className="text-white font-semibold">{activeInquiry.phone}</span> 
                            {lang === 'fr' ? ' d’ici 12 heures.' : ' within 12 hours.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full flex items-center justify-center border border-dashed border-neutral-900 p-12 text-center text-neutral-500 font-light text-sm">
                    {t.selectTransmission}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
