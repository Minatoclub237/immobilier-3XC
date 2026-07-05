import React from 'react';
import { TEAM_MEMBERS } from '../data';
import { Shield, Compass, Landmark, Users, Award, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { TRANSLATIONS } from '../translations';

interface EditorialAboutProps {
  lang: 'en' | 'fr';
  onOpenInquiry: () => void;
}

export const EditorialAbout: React.FC<EditorialAboutProps> = ({ lang, onOpenInquiry }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="w-full min-h-screen bg-[#020202] text-white pt-24 pb-36 px-4 sm:px-8 md:px-16 font-geist relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-24 md:space-y-36">
        {/* Section 1: Philosophy Intro */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6">
            <p className="text-amber-500 text-[10px] sm:text-xs tracking-[0.3em] uppercase font-semibold">
              {t.thePhilosophy}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-haboro tracking-tight leading-[1.1] uppercase">
              {t.beyondOwnership} <br />
              <span className="text-neutral-400 font-light italic capitalize font-sans">{lang === 'fr' ? 'Portefeuilles de transmission' : 'Generational Legacy Portfolios'}</span>
            </h2>
            <div className="h-0.5 w-16 bg-amber-500" />
            <p className="text-neutral-300 font-light text-sm sm:text-base leading-relaxed">
              {t.philosophyIntro}
            </p>
            <p className="text-neutral-400 font-light text-xs sm:text-sm leading-relaxed">
              {t.philosophyBody}
            </p>
          </div>

          {/* Quick Metrics card list */}
          <div className="md:col-span-5 bg-[#080808] border border-neutral-900 p-8 sm:p-10 space-y-8 relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 blur-2xl pointer-events-none" />
            
            <div className="flex items-start gap-4">
              <span className="text-2xl font-light text-amber-500 font-haboro">01</span>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-white uppercase">{t.sovereignIntegrity}</h4>
                <p className="text-xs text-neutral-400 font-light mt-1">{t.sovereignDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-neutral-900 pt-6">
              <span className="text-2xl font-light text-amber-500 font-haboro">02</span>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-white uppercase">{t.retention}</h4>
                <p className="text-xs text-neutral-400 font-light mt-1">{t.retentionDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-neutral-900 pt-6">
              <span className="text-2xl font-light text-amber-500 font-haboro">03</span>
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-white uppercase">{t.transacted}</h4>
                <p className="text-xs text-neutral-400 font-light mt-1">{t.transactedDesc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Core Pillars of Trust */}
        <section className="space-y-12 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-amber-500 text-[10px] tracking-[0.3em] uppercase font-semibold">
              {t.protocol}
            </p>
            <h3 className="text-2xl sm:text-3xl font-haboro tracking-tight text-white mt-2 uppercase">
              {t.fivePillars}
            </h3>
            <p className="text-neutral-500 text-xs sm:text-sm font-light mt-3">
              {t.protocolDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 transition-all">
              <Shield className="w-5 h-5 text-amber-500 mb-4" />
              <h4 className="text-sm tracking-wider uppercase font-semibold mb-2">{t.confidentialRegistry}</h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {t.registryDesc}
              </p>
            </div>

            <div className="p-6 bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 transition-all">
              <Compass className="w-5 h-5 text-amber-500 mb-4" />
              <h4 className="text-sm tracking-wider uppercase font-semibold mb-2">{t.diplomaticAccess}</h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {t.diplomaticDesc}
              </p>
            </div>

            <div className="p-6 bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 transition-all">
              <Landmark className="w-5 h-5 text-amber-500 mb-4" />
              <h4 className="text-sm tracking-wider uppercase font-semibold mb-2">{t.taxPlanning}</h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {t.taxDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Meet the Liaison Team */}
        <section className="space-y-12">
          <div className="border-b border-neutral-900 pb-6">
            <p className="text-amber-500 text-[10px] tracking-[0.3em] uppercase font-semibold">
              {t.trustedAdvisors}
            </p>
            <h3 className="text-2xl sm:text-3xl font-haboro tracking-tight text-white mt-1 uppercase">
              {t.eliteLiaisonOffice}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, idx) => {
              const displayRole = lang === 'fr' && member.roleFr ? member.roleFr : member.role;
              const displayBio = lang === 'fr' && member.bioFr ? member.bioFr : member.bio;

              return (
                <div key={idx} className="group bg-[#080808] border border-neutral-950 p-6 flex flex-col justify-between hover:border-neutral-900 transition-all duration-300">
                  <div>
                    {/* Photo area */}
                    <div className="relative aspect-square w-full bg-neutral-900 mb-6 overflow-hidden">
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    </div>

                    <span className="text-[10px] text-amber-500 tracking-wider uppercase font-semibold">{displayRole}</span>
                    <h4 className="text-lg font-haboro text-white mt-1 mb-3">{member.name}</h4>
                    <p className="text-neutral-400 text-xs font-light leading-relaxed">
                      {displayBio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-900/60 flex justify-end">
                    <span className="text-[10px] tracking-widest text-neutral-500 uppercase group-hover:text-amber-400 transition-colors">
                      {lang === 'fr' ? 'Conseiller Privé de Liaison' : 'Private Liaison Counsel'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 4: Elite Partnership Network */}
        <section className="bg-[#050505] border border-neutral-900 p-8 sm:p-12 relative animate-fade-in">
          <div className="absolute top-0 left-0 w-full h-full bg-radial-[circle_at_bottom_right,rgba(197,168,128,0.03)_0%,transparent_60%] pointer-events-none" />

          <div className="max-w-3xl space-y-6">
            <p className="text-amber-500 text-[10px] tracking-[0.3em] uppercase font-semibold">
              {t.globalAlliances}
            </p>
            <h3 className="text-2xl sm:text-3xl font-haboro text-white tracking-tight leading-tight uppercase">
              {t.exclusiveNetwork}
            </h3>
            <p className="text-neutral-300 text-sm font-light leading-relaxed">
              {t.alliancesDesc}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 text-center text-[10px] tracking-widest uppercase font-semibold text-neutral-400">
              <div className="p-4 border border-neutral-900 bg-black/60">{t.privateBanking}</div>
              <div className="p-4 border border-neutral-900 bg-black/60">{t.yachtCharters}</div>
              <div className="p-4 border border-neutral-900 bg-black/60">{t.familyOffices}</div>
              <div className="p-4 border border-neutral-900 bg-black/60">{t.sovereignTrusts}</div>
            </div>

            <div className="pt-8">
              <button
                onClick={onOpenInquiry}
                className="bg-white text-black font-semibold text-xs py-3.5 px-8 tracking-widest uppercase hover:bg-neutral-200 transition-colors rounded-none flex items-center gap-2 cursor-pointer"
              >
                <span>{t.initiatePartnership}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
