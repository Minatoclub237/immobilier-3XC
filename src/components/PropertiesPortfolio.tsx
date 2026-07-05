import React, { useState } from 'react';
import { PROPERTIES } from '../data';
import { Property } from '../types';
import { Search, Compass, Shield, Maximize2, Sparkles, Filter, ChevronRight, X, Clock, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../translations';

interface PropertiesPortfolioProps {
  lang: 'en' | 'fr';
  onOpenInquiry: (property: Property) => void;
}

export const PropertiesPortfolio: React.FC<PropertiesPortfolioProps> = ({ lang, onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const t = TRANSLATIONS[lang];

  const categories = ['All', 'Off-Market', 'Penthouses', 'Private Island', 'Architectural'];

  const categoriesMapFr: Record<string, string> = {
    All: 'Tous',
    'Off-Market': 'Hors Marché',
    Penthouses: 'Penthouses',
    'Private Island': 'Île Privée',
    Architectural: 'Architectural'
  };

  const filteredProperties = PROPERTIES.filter((prop) => {
    const matchesCategory = selectedCategory === 'All' || prop.category === selectedCategory;
    
    // Support localized title & description searches too!
    const titleText = lang === 'fr' && prop.titleFr ? prop.titleFr : prop.title;
    const descText = lang === 'fr' && prop.descriptionFr ? prop.descriptionFr : prop.description;
    const locationText = lang === 'fr' && prop.locationFr ? prop.locationFr : prop.location;

    const matchesSearch =
      titleText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      locationText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      descText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-[#050505] text-white pt-24 pb-36 px-4 sm:px-8 md:px-16 font-geist relative">
      {/* Subtle background luxury details */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-neutral-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Editorial Heading */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <p className="text-amber-500 text-[10px] sm:text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            {t.curatedListings}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-haboro tracking-tight max-w-3xl leading-[1.1] text-white mb-6 uppercase">
            {t.redefiningAcquisitions}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl font-light leading-relaxed">
            {t.portfolioDescription}
          </p>
        </div>

        {/* Filter and Search controls */}
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-neutral-900 pb-8 mb-12">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const label = lang === 'fr' ? categoriesMapFr[cat] : cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2.5 text-xs sm:text-sm tracking-wider font-light uppercase border transition-all duration-300 rounded-none ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-black border-amber-500 font-medium'
                      : 'bg-transparent text-neutral-400 border-neutral-900 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-900 focus:border-amber-500/50 py-3 pl-11 pr-4 text-sm font-light text-white outline-none rounded-none tracking-wide transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs"
              >
                {lang === 'fr' ? 'Effacer' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        {/* Properties Bento Grid */}
        {filteredProperties.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-neutral-900">
            <Compass className="w-10 h-10 text-neutral-700 mx-auto mb-4 animate-pulse" />
            <p className="text-neutral-400 font-light text-sm">
              {t.noListings}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 text-xs text-amber-500 hover:text-amber-400 uppercase tracking-widest font-semibold"
            >
              {t.resetCoordinates}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => {
              const displayTitle = lang === 'fr' && property.titleFr ? property.titleFr : property.title;
              const displayLocation = lang === 'fr' && property.locationFr ? property.locationFr : property.location;
              const displayDesc = lang === 'fr' && property.descriptionFr ? property.descriptionFr : property.description;
              const displayCategory = lang === 'fr' ? categoriesMapFr[property.category] || property.category : property.category;

              return (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="group flex flex-col bg-[#0b0b0b] border border-neutral-950 overflow-hidden relative cursor-pointer hover:border-neutral-800 transition-all duration-300"
                  onClick={() => setSelectedProperty(property)}
                >
                  {/* Image Wrap */}
                  <div className="relative aspect-[16/11] overflow-hidden bg-neutral-950">
                    <img
                      src={property.imageUrl}
                      alt={displayTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    
                    {/* Category Tag */}
                    <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-amber-500 text-[9px] tracking-widest uppercase py-1.5 px-3 font-semibold border border-amber-500/20">
                      {displayCategory}
                    </span>

                    {/* Pricing tag */}
                    <span className="absolute bottom-4 right-4 bg-black/90 backdrop-blur-md text-white text-xs tracking-wider uppercase py-1.5 px-3 border border-neutral-800 font-mono">
                      {property.price}
                    </span>
                  </div>

                  {/* Info Area */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] tracking-widest text-neutral-500 uppercase block mb-1">
                        {displayLocation}
                      </span>
                      <h3 className="text-xl font-haboro text-white group-hover:text-amber-400 transition-colors mb-3">
                        {displayTitle}
                      </h3>
                      <p className="text-neutral-400 text-xs font-light leading-relaxed line-clamp-2">
                        {displayDesc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-neutral-900/60 flex items-center justify-between text-[11px] text-neutral-500 tracking-wider">
                      <span>{property.bedrooms} {lang === 'fr' ? 'Chambres' : 'Beds'} • {property.bathrooms} {lang === 'fr' ? 'Bains' : 'Baths'}</span>
                      <span>{lang === 'fr' ? `${Math.round(property.areaSqFt * 0.092903)} M²` : `${property.areaSqFt.toLocaleString()} SQ FT`}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Elegant Immersive Property Details Drawer/Modal */}
      <AnimatePresence>
        {selectedProperty && (() => {
          const displayTitle = lang === 'fr' && selectedProperty.titleFr ? selectedProperty.titleFr : selectedProperty.title;
          const displayLocation = lang === 'fr' && selectedProperty.locationFr ? selectedProperty.locationFr : selectedProperty.location;
          const displayDesc = lang === 'fr' && selectedProperty.descriptionFr ? selectedProperty.descriptionFr : selectedProperty.description;
          const displayCategory = lang === 'fr' ? categoriesMapFr[selectedProperty.category] || selectedProperty.category : selectedProperty.category;
          const displayHighlights = lang === 'fr' && selectedProperty.highlightsFr ? selectedProperty.highlightsFr : selectedProperty.highlights;
          const displayYield = lang === 'fr' && selectedProperty.investorYieldFr ? selectedProperty.investorYieldFr : selectedProperty.investorYield;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProperty(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-md"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                className="bg-neutral-950 border border-neutral-800 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="absolute top-6 right-6 text-neutral-400 hover:text-white transition-colors z-20 bg-neutral-900/80 p-2 border border-neutral-800 rounded-none hover:bg-neutral-900"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Left side: Luxury image & specifications */}
                  <div className="relative h-64 md:h-auto md:min-h-[480px] bg-neutral-950">
                    <img
                      src={selectedProperty.imageUrl}
                      alt={displayTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    
                    {/* Floating pricing & tag info */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="bg-amber-500 text-black text-[9px] tracking-widest uppercase py-1 px-2.5 font-bold mb-2 inline-block">
                        {displayCategory}
                      </span>
                      <h4 className="text-2xl font-haboro text-white leading-tight mb-1">
                        {displayTitle}
                      </h4>
                      <p className="text-neutral-300 text-xs tracking-wider">{displayLocation}</p>
                    </div>
                  </div>

                  {/* Right side: Detailed text, highlights, liaison CTA */}
                  <div className="p-8 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-baseline border-b border-neutral-900 pb-4 mb-6">
                        <span className="text-2xl font-geist font-light text-amber-500 font-mono">
                          {selectedProperty.price}
                        </span>
                        {displayYield && (
                          <span className="text-[10px] tracking-widest text-neutral-400 uppercase bg-neutral-900 px-2 py-1 border border-neutral-800">
                            {t.yield}: {displayYield}
                          </span>
                        )}
                      </div>

                      <p className="text-neutral-300 text-sm font-light leading-relaxed mb-6">
                        {displayDesc}
                      </p>

                      {/* Quick Specs */}
                      <div className="grid grid-cols-3 gap-4 bg-neutral-900/40 border border-neutral-900 p-4 mb-6 text-center">
                        <div>
                          <p className="text-neutral-500 text-[9px] tracking-widest uppercase">{lang === 'fr' ? 'Chambres' : 'Bedrooms'}</p>
                          <p className="text-white text-lg font-light mt-1">{selectedProperty.bedrooms}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500 text-[9px] tracking-widest uppercase">{lang === 'fr' ? 'Salles de bain' : 'Bathrooms'}</p>
                          <p className="text-white text-lg font-light mt-1">{selectedProperty.bathrooms}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500 text-[9px] tracking-widest uppercase">{lang === 'fr' ? 'Superficie' : 'Area'}</p>
                          <p className="text-white text-sm font-light mt-1.5">
                            {lang === 'fr' 
                              ? `${Math.round(selectedProperty.areaSqFt * 0.092903)} m²` 
                              : `${selectedProperty.areaSqFt.toLocaleString()} sqft`}
                          </p>
                        </div>
                      </div>

                      {/* Key Highlights */}
                      <div className="mb-8">
                        <p className="text-xs tracking-wider text-neutral-400 font-semibold mb-3 uppercase flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-amber-500" /> {t.privateSpecs}
                        </p>
                        <ul className="space-y-2">
                          {displayHighlights.map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300 font-light">
                              <span className="w-1.5 h-1.5 bg-amber-500 mt-1.5 shrink-0" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3 mt-4">
                      <button
                        onClick={() => {
                          onOpenInquiry(selectedProperty);
                          setSelectedProperty(null);
                        }}
                        className="w-full bg-amber-500 text-black py-4 text-xs tracking-widest uppercase font-semibold hover:bg-amber-400 transition-all rounded-none cursor-pointer"
                      >
                        {t.requestBriefing}
                      </button>
                      <button
                        onClick={() => setSelectedProperty(null)}
                        className="w-full bg-transparent text-neutral-400 hover:text-white border border-neutral-900 hover:border-neutral-700 py-3 text-xs tracking-widest uppercase font-light transition-all rounded-none cursor-pointer"
                      >
                        {t.returnToListings}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};
