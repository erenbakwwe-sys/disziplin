import React, { useState } from 'react';
import { Flame, X, ArrowRight, PlaySquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// TikTok Stoic Edit Video ID'leri
const STOIC_TIKTOK_VIDEOS = [
  "7574497020996554006", // Inspirational Marcus Aurelius Stoic Quotes Edit
  "7595555394668285206", // Marcus Aurelius edit
  "7613154485564640534", // Stoicism edit
  "7580133910512733471", // Stoic edit philosophy
  "7600742331939032342", // Stoicism selfimprovement
  "7611509332370394400", // Stoic edit viral
  "7614442777601985814", // Discipline wisdom
  "7601203799751118087"  // Stoicism psychology
];

export const MotivationDose: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % STOIC_TIKTOK_VIDEOS.length);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full mt-4 glass-card glass-card-hover text-zinc-100 font-bold py-3 rounded-xl flex items-center justify-center gap-2 group"
      >
        <Flame className="w-5 h-5 group-hover:scale-110 transition-transform text-orange-500" />
        STOIC MOTİVASYONU
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm aspect-[9/16] bg-zinc-900 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.8)] border border-zinc-800 flex flex-col"
            >
              {/* Header */}
              <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/90 to-transparent">
                <div className="flex items-center gap-2 text-zinc-300 font-bold text-sm tracking-widest uppercase">
                  <PlaySquare className="w-4 h-4 text-orange-500" />
                  STOIC EDIT
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-colors border border-zinc-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video Player (TikTok Embed) */}
              <div className="flex-1 w-full h-full bg-black flex items-center justify-center">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.tiktok.com/embed/v2/${STOIC_TIKTOK_VIDEOS[currentIndex]}`}
                  title="Stoic Motivation Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full object-cover"
                ></iframe>
              </div>

              {/* Footer / Next Button */}
              <div className="absolute bottom-0 inset-x-0 p-6 flex justify-center z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <button
                  onClick={nextVideo}
                  className="bg-zinc-100 text-black font-bold py-3 px-6 rounded-full flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  Sonraki Edit
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
            
            <p className="text-zinc-500 text-xs mt-6 text-center max-w-sm">
              Videolar TikTok üzerinden çekilmektedir. Yüklenmesi birkaç saniye sürebilir.
            </p>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
