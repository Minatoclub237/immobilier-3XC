import React, { useState, useEffect, useRef } from 'react';
import { SplashLoader } from './components/SplashLoader';
import { PropertiesPortfolio } from './components/PropertiesPortfolio';
import { InquiryForm } from './components/InquiryForm';
import { EditorialAbout } from './components/EditorialAbout';
import { PrivateInquiriesPortal } from './components/PrivateInquiriesPortal';
import { Property, Inquiry } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Menu, X, Shield, Phone, Mail, Sparkles, MapPin, Award } from 'lucide-react';
import { TRANSLATIONS } from './translations';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<'home' | 'properties' | 'about' | 'partnership' | 'vault'>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [inquiriesCount, setInquiriesCount] = useState(0);
  
  // Default to French to prioritize the Belgian & French-speaking European elite clients!
  const [lang, setLang] = useState<'en' | 'fr'>('fr');

  const t = TRANSLATIONS[lang];

  // Scroll Gallery states for home view
  const [scrollProgress, setScrollProgress] = useState(0);

  // Update inquiry count from localStorage
  const updateInquiriesCount = () => {
    const data = localStorage.getItem('velora_inquiries');
    if (data) {
      try {
        const list = JSON.parse(data);
        setInquiriesCount(list.length);
      } catch (e) {
        setInquiriesCount(0);
      }
    }
  };

  useEffect(() => {
    updateInquiriesCount();
  }, []);

  // Scroll handler for home page cinematic interactions.
  // Uses requestAnimationFrame to coalesce scroll events into a single state
  // update per frame — essential for fluid 60fps scrolling on mobile.
  useEffect(() => {
    if (activeTab !== 'home' || showSplash) return;

    let ticking = false;
    let lastProgress = -1;

    const compute = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;
      // Skip re-render if the change is imperceptible (avoids wasted work on mobile)
      if (Math.abs(progress - lastProgress) < 0.0005) return;
      lastProgress = progress;
      setScrollProgress(progress);
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(compute);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on load/render to set initial coordinates
    compute();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTab, showSplash]);

  // If we change tabs, scroll back to the top of the viewport
  const changeTab = (tab: 'home' | 'properties' | 'about' | 'partnership' | 'vault') => {
    setActiveTab(tab);
    setMenuOpen(false);
    // Smooth scroll back to top of document
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquirySuccess = (newInquiry: Inquiry) => {
    updateInquiriesCount();
  };

  const handleOpenInquiryWithProperty = (property: Property) => {
    setSelectedProperty(property);
    setShowInquiryForm(true);
  };

  // Compute CSS values for the Home Immersive Scroll exactly matching original JS formulas
  const lineProgress = Math.max(0, Math.min(1, scrollProgress / 0.06));
  const expandProgress = Math.max(0, Math.min(1, (scrollProgress - 0.06) / 0.10));
  
  // Custom easeOutCubic curve for expansion
  const eased = expandProgress < 0.5
    ? 4 * expandProgress * expandProgress * expandProgress
    : 1 - Math.pow(-2 * expandProgress + 2, 3) / 2;

  let rectWidth = '0px';
  if (scrollProgress > 0 && scrollProgress <= 0.06) {
    rectWidth = `${lineProgress * 50}px`;
  } else if (scrollProgress > 0.06) {
    rectWidth = eased >= 0.95 ? '100vw' : `calc(50px + ${eased * 100}vw)`;
  }

  const showRect = scrollProgress > 0;
  const rectFullscreen = scrollProgress >= 0.16;

  // Property Image specs
  const starts = [0.16, 0.34, 0.50];
  const durations = [0.18, 0.16, 0.14];
  
  // Compute images scale and opacity
  const imgData = starts.map((start, i) => {
    const p = Math.max(0, Math.min(1, (scrollProgress - start) / durations[i]));
    return {
      visible: p > 0,
      scale: 0.2 + p * 0.8,
      opacity: Math.min(1, p * 4)
    };
  });

  // Black text screen: 0.64 - 0.78
  const blackTextProgress = Math.max(0, Math.min(1, (scrollProgress - 0.64) / 0.14));
  const morphProgress = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.12));
  const showBlackText = blackTextProgress > 0 && scrollProgress < 0.90;
  const blackTextScale = 0.2 + blackTextProgress * 0.8;
  const blackTextOpacity = Math.min(1, blackTextProgress * 4);
  const blackHeadingOpacity = scrollProgress >= 0.78 ? Math.max(0, 1 - morphProgress * 3) : 1;

  // White screen: 0.78+
  const whiteTextProgress = Math.max(0, Math.min(1, (scrollProgress - 0.90) / 0.10));
  const showWhiteScreen = scrollProgress >= 0.78;
  const whiteBgColor = `rgb(${Math.round(morphProgress * 255)}, ${Math.round(morphProgress * 255)}, ${Math.round(morphProgress * 255)})`;
  const whiteTextOpacity = whiteTextProgress > 0
    ? Math.min(1, whiteTextProgress * 2.5)
    : Math.max(0, morphProgress * 2 - 1);

  return (
    <div className="relative min-h-screen text-white select-none">
      {/* 1. Splash Loader */}
      {showSplash && (
        <SplashLoader lang={lang} onComplete={() => setShowSplash(false)} />
      )}

      {/* 2. Top Header Nav (Sticky and luxurious glassmorphism effect) */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/95 via-black/50 to-transparent backdrop-blur-[4px] transition-all py-4 sm:py-5 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left language toggle switch */}
          <div className="flex items-center shrink-0">
            <div className="flex items-center bg-neutral-950/80 border border-neutral-900 rounded-none px-1 py-1">
              <button
                onClick={() => setLang('en')}
                className={`text-[9px] sm:text-[10px] tracking-wider font-mono font-medium px-2 py-1 transition-all cursor-pointer rounded-none uppercase ${
                  lang === 'en'
                    ? 'text-amber-500 bg-neutral-900 font-bold'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('fr')}
                className={`text-[9px] sm:text-[10px] tracking-wider font-mono font-medium px-2 py-1 transition-all cursor-pointer rounded-none uppercase ${
                  lang === 'fr'
                    ? 'text-amber-500 bg-neutral-900 font-bold'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                FR
              </button>
            </div>
          </div>

          {/* Centered Brand Title with subtle glowing tracking */}
          <button
            onClick={() => changeTab('home')}
            className="text-white hover:text-amber-400 transition-colors duration-500 font-haboro text-base sm:text-2xl tracking-[0.2em] sm:tracking-[0.25em] cursor-pointer whitespace-nowrap shrink"
          >
            VELORA
          </button>

          {/* Right Action button */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {inquiriesCount > 0 && (
              <button
                onClick={() => changeTab('vault')}
                className="flex items-center gap-1 px-2 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] tracking-widest uppercase font-semibold cursor-pointer rounded-none hover:bg-amber-500/20 transition-all"
              >
                <Shield className="w-2.5 h-2.5" /> 
                <span className="hidden md:inline">{t.vault}</span>
                <span>({inquiriesCount})</span>
              </button>
            )}
            <button
              onClick={() => {
                setSelectedProperty(null);
                setShowInquiryForm(true);
              }}
              className="bg-white text-black hover:bg-neutral-200 text-[9px] sm:text-xs font-semibold py-2 px-3 sm:py-2.5 sm:px-6 tracking-[0.1em] transition-all rounded-none uppercase cursor-pointer whitespace-nowrap border border-white hover:border-neutral-200"
            >
              <span className="hidden sm:inline">{t.getInTouch}</span>
              <span className="sm:hidden">{lang === 'fr' ? 'CONTACT' : 'CONTACT'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Main Views container */}
      <main className="relative z-10">
        {activeTab === 'home' && (
          <div className="relative">
            {/* Cinematic background home video loop */}
            <section className="fixed inset-0 h-screen w-full overflow-hidden z-0 bg-black">
              <video
                id="hero-video"
                src="/assets/videos/hero.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover filter brightness-75 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/30" />

              {/* Home Landing Hero text */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                  className="text-white text-xl sm:text-3xl md:text-5xl lg:text-6xl font-haboro max-w-5xl leading-[1.15] tracking-[0.03em] uppercase drop-shadow-md whitespace-pre-line"
                >
                  {t.heroHeading}
                </motion.h2>
                
                {/* Scroll Down Indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ delay: 1.8, duration: 1 }}
                  className="absolute bottom-28 flex flex-col items-center gap-2 text-neutral-400 text-[10px] tracking-[0.3em] uppercase"
                >
                  <span className="animate-bounce">↓</span>
                  <span>{t.scrollExplore}</span>
                </motion.div>
              </div>
            </section>

            {/* Cinematic Scroll Gallery Overlays exactly matching native layout formulas */}
            <div className="fixed inset-0 z-10 pointer-events-none select-none">
              {/* Central growing line */}
              {showRect && !rectFullscreen && (
                <div
                  id="rect-line"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    height: '100%',
                    backgroundColor: '#000000',
                    width: rectWidth,
                  }}
                />
              )}

              {/* Fullscreen Overlay when expanded */}
              {rectFullscreen && (
                <div className="absolute inset-0 block">
                  {/* Black foundation backdrop */}
                  <div className="absolute inset-0 bg-black" />

                  {/* Property Slide 1 */}
                  {imgData[0].visible && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-[85vw] max-w-[900px] aspect-[16/10] sm:w-full sm:h-full sm:max-w-none sm:aspect-auto overflow-hidden sm:rounded-none rounded-lg border border-neutral-900 sm:border-0 will-change-[transform,opacity] [transform:translateZ(0)] [backface-visibility:hidden]"
                        style={{
                          transform: `scale(${imgData[0].scale})`,
                          opacity: imgData[0].opacity,
                        }}
                      >
                        <img
                          src="/assets/images/villa-horizon.jpg"
                          alt="Villa L'Horizon"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        {/* Interactive floating label */}
                        <div className="absolute bottom-10 left-10 text-left bg-black/60 backdrop-blur-md p-4 border border-neutral-800/50">
                          <p className="text-amber-500 text-[9px] tracking-widest uppercase font-bold">Villa L'Horizon</p>
                          <p className="text-white text-xs tracking-wider">
                            {lang === 'fr' ? 'Knokke-Heist, Belgique • €14 800 000' : 'Knokke-Heist, Belgium • €14,800,000'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Property Slide 2 */}
                  {imgData[1].visible && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-[85vw] max-w-[900px] aspect-[16/10] sm:w-full sm:h-full sm:max-w-none sm:aspect-auto overflow-hidden sm:rounded-none rounded-lg border border-neutral-900 sm:border-0 will-change-[transform,opacity] [transform:translateZ(0)] [backface-visibility:hidden]"
                        style={{
                          transform: `scale(${imgData[1].scale})`,
                          opacity: imgData[1].opacity,
                        }}
                      >
                        <img
                          src="/assets/images/obsidian-sanctum.webp"
                          alt="Le Sanctuaire d'Obsidienne"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-10 left-10 text-left bg-black/60 backdrop-blur-md p-4 border border-neutral-800/50">
                          <p className="text-amber-500 text-[9px] tracking-widest uppercase font-bold">
                            {lang === 'fr' ? "Le Sanctuaire d'Obsidienne" : 'The Obsidian Sanctum'}
                          </p>
                          <p className="text-white text-xs tracking-wider">
                            {lang === 'fr' ? 'Zurich, Suisse • CHF 18 450 000' : 'Zurich, Switzerland • CHF 18,450,000'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Property Slide 3 */}
                  {imgData[2].visible && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-[85vw] max-w-[900px] aspect-[16/10] sm:w-full sm:h-full sm:max-w-none sm:aspect-auto overflow-hidden sm:rounded-none rounded-lg border border-neutral-900 sm:border-0 will-change-[transform,opacity] [transform:translateZ(0)] [backface-visibility:hidden]"
                        style={{
                          transform: `scale(${imgData[2].scale})`,
                          opacity: imgData[2].opacity,
                        }}
                      >
                        <img
                          src="/assets/images/aurelia-penthouse.webp"
                          alt="Le Penthouse Aurelia"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-10 left-10 text-left bg-black/60 backdrop-blur-md p-4 border border-neutral-800/50">
                          <p className="text-amber-500 text-[9px] tracking-widest uppercase font-bold">
                            {lang === 'fr' ? 'Le Penthouse Aurelia' : 'The Aurelia Penthouse'}
                          </p>
                          <p className="text-white text-xs tracking-wider">
                            {lang === 'fr' ? 'Milan, Italie • €12 200 000' : 'Milan, Italy • €12,200,000'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Immersive Black Text Screen */}
                  {showBlackText && (
                    <div
                      id="black-text-screen"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 5,
                        transform: `scale(${blackTextScale})`,
                        opacity: blackTextOpacity,
                      }}
                    >
                      <div className="absolute inset-0 bg-black" />
                      <h2
                        className="relative text-white text-center font-geist font-light max-w-2xl px-6 leading-[1.3] text-xl sm:text-2xl md:text-4xl"
                        style={{ opacity: blackHeadingOpacity }}
                      >
                        {lang === 'fr' ? (
                          <>Accédez à des opportunités immobilières exceptionnelles <span className="text-amber-500">dans le monde entier.</span></>
                        ) : (
                          <>Access exceptional real estate<br />opportunities <span className="text-amber-500">worldwide.</span></>
                        )}
                      </h2>
                    </div>
                  )}

                  {/* Immersive Morphing White Screen */}
                  {showWhiteScreen && (
                    <div
                      id="white-screen"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 6,
                        backgroundColor: whiteBgColor,
                        opacity: morphProgress,
                      }}
                    >
                      <h2
                        className="text-[#262626] text-center font-geist font-light max-w-2xl px-6 leading-[1.3] text-xl sm:text-2xl md:text-4xl"
                        style={{ opacity: whiteTextOpacity }}
                      >
                        {lang === 'fr' ? (
                          <>Bâti sur la confiance et <span className="text-amber-500 font-normal">l'expertise.</span></>
                        ) : (
                          <>Built on trust and <span className="text-amber-500 font-normal">expertise.</span></>
                        )}
                      </h2>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Scroll spacer forcing length for scroll formulas */}
            <div id="scroll-spacer" className="h-[900vh] relative z-0" />
          </div>
        )}

        {activeTab === 'properties' && (
          <PropertiesPortfolio lang={lang} onOpenInquiry={handleOpenInquiryWithProperty} />
        )}

        {activeTab === 'about' && (
          <EditorialAbout lang={lang} onOpenInquiry={() => { setSelectedProperty(null); setShowInquiryForm(true); }} />
        )}

        {activeTab === 'vault' && (
          <PrivateInquiriesPortal lang={lang} />
        )}
      </main>

      {/* 4. Morphing Bottom Bar Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40 pb-5 sm:pb-8 md:pb-10 flex justify-center pointer-events-none select-none">
        <div
          className={`bg-black border border-neutral-900 rounded-none shadow-2xl overflow-hidden relative flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto h-14 ${
            menuOpen ? 'w-14 max-w-14' : 'w-72 max-w-[85vw]'
          }`}
        >
          {/* Bar content shown when NOT menu collapsed */}
          <AnimatePresence mode="wait">
            {!menuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full flex items-center justify-between px-4 sm:px-6"
              >
                {/* Left Active icon indicators */}
                <button
                  onClick={() => changeTab('home')}
                  className="flex items-center justify-center w-10 h-10 hover:text-amber-400 transition-colors shrink-0 cursor-pointer"
                >
                  <Home className={`w-5 h-5 ${activeTab === 'home' ? 'text-amber-500' : 'text-neutral-400'}`} />
                </button>

                {/* Centered context label */}
                <span className="text-white text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold text-center select-none truncate font-sans">
                  {activeTab === 'home'
                    ? t.home
                    : activeTab === 'properties'
                    ? t.portfolio
                    : activeTab === 'about'
                    ? t.philosophy
                    : activeTab === 'vault'
                    ? t.vault
                    : 'PARTNERSHIP'}
                </span>

                {/* Right menu button */}
                <button
                  onClick={() => setMenuOpen(true)}
                  className="flex flex-col items-center justify-center w-10 h-10 hover:text-amber-400 transition-colors shrink-0 gap-1.5 cursor-pointer animate-pulse"
                >
                  <div className="w-5 h-0.5 bg-white" />
                  <div className="w-5 h-0.5 bg-white" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Morphed Close circle shown when open */}
          <button
            onClick={() => setMenuOpen(false)}
            className={`absolute inset-0 flex items-center justify-center hover:text-amber-400 transition-opacity rounded-none cursor-pointer ${
              menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* 5. Luxury Full-Screen Menu Overlay Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/90 z-30"
            />

            {/* Slide up Drawer Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95, x: '-50%' }}
              animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
              exit={{ opacity: 0, y: 50, scale: 0.95, x: '-50%' }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              className="fixed bottom-24 sm:bottom-28 md:bottom-32 left-1/2 z-35 w-[92vw] max-w-[480px] bg-neutral-950 border border-neutral-900 p-6 sm:p-10 text-left shadow-2xl rounded-none font-geist"
            >
              <p className="text-neutral-500 text-[10px] tracking-[0.3em] uppercase font-semibold mb-6">
                {t.registryIndex}
              </p>

              {/* Navigation links */}
              <ul className="space-y-1 font-haboro">
                <li className="border-b border-neutral-900/40">
                  <button
                    onClick={() => changeTab('home')}
                    className={`w-full py-3 text-left text-xl sm:text-2xl tracking-wide transition-colors cursor-pointer ${
                      activeTab === 'home' ? 'text-amber-500' : 'text-white hover:text-amber-300'
                    }`}
                  >
                    {t.homeImmersive}
                  </button>
                </li>
                <li className="border-b border-neutral-900/40">
                  <button
                    onClick={() => changeTab('properties')}
                    className={`w-full py-3 text-left text-xl sm:text-2xl tracking-wide transition-colors cursor-pointer ${
                      activeTab === 'properties' ? 'text-amber-500' : 'text-white hover:text-amber-300'
                    }`}
                  >
                    {t.offMarketListings}
                  </button>
                </li>
                <li className="border-b border-neutral-900/40">
                  <button
                    onClick={() => changeTab('about')}
                    className={`w-full py-3 text-left text-xl sm:text-2xl tracking-wide transition-colors cursor-pointer ${
                      activeTab === 'about' ? 'text-amber-500' : 'text-white hover:text-amber-300'
                    }`}
                  >
                    {t.editorialPhilosophy}
                  </button>
                </li>
                <li className="border-b border-neutral-900/40">
                  <button
                    onClick={() => changeTab('vault')}
                    className={`w-full py-3 text-left text-xl sm:text-2xl tracking-wide transition-colors cursor-pointer ${
                      activeTab === 'vault' ? 'text-amber-500' : 'text-white hover:text-amber-300'
                    }`}
                  >
                    {t.confidentialVault} {inquiriesCount > 0 && `(${inquiriesCount})`}
                  </button>
                </li>
              </ul>

              {/* Footer contact lines */}
              <div className="mt-8 pt-6 border-t border-neutral-900/80 space-y-3 font-geist">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-500">{t.privateLine}:</span>
                  <span className="text-white font-mono hover:text-amber-400 transition-colors">+44 020 8156 7290</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-500">{t.secureMail}:</span>
                  <span className="text-white font-mono hover:text-amber-400 transition-colors">hello@velora.com</span>
                </div>
              </div>

              {/* Instant CTA inside Menu */}
              <button
                onClick={() => {
                  setSelectedProperty(null);
                  setMenuOpen(false);
                  setShowInquiryForm(true);
                }}
                className="w-full mt-6 bg-white hover:bg-neutral-200 text-black font-semibold text-xs py-3.5 tracking-widest uppercase transition-colors rounded-none cursor-pointer"
              >
                {t.contactAppointment}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. Confidential Briefing/Inquiry Modal */}
      <AnimatePresence>
        {showInquiryForm && (
          <InquiryForm
            lang={lang}
            property={selectedProperty}
            onClose={() => {
              setShowInquiryForm(false);
              setSelectedProperty(null);
            }}
            onSubmitSuccess={handleInquirySuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
