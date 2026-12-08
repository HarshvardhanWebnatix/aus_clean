import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface LocationGateModalProps {
  open: boolean;
  onComplete: () => void;
}

const CITIES = [
  {
    region: 'Melbourne' as const,
    state: 'Victoria',
  },
  {
    region: 'Sydney' as const,
    state: 'New South Wales',
  },
];

export const LocationGateModal: React.FC<LocationGateModalProps> = ({
  open,
  onComplete,
}) => {
  const { region, setRegion, pushToast } = useStore();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const chooseLocation = (selected: 'Melbourne' | 'Sydney') => {
    setRegion(selected);
    pushToast(`Location set to ${selected}`);
    onComplete();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="clean-location-gate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9500] bg-[#111C16]/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-md rounded-2xl bg-white border border-[#CFEAD9] shadow-2xl overflow-hidden"
          >
            <div className="h-1.5 bg-gradient-to-r from-[#018340] to-[#00A14E]" />

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#DCEBE2]">
                <img
                  src="/images/brand/logo.png"
                  alt="Aus Pure Foods"
                  className="h-9 w-auto object-contain shrink-0"
                />
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#111C16] leading-tight">
                    Select Delivery Location
                  </h2>
                  <p className="text-xs text-[#4A5D52]">
                    Choose your city to continue
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {CITIES.map((city) => {
                  const active = region === city.region;
                  return (
                    <button
                      key={city.region}
                      type="button"
                      onClick={() => chooseLocation(city.region)}
                      className={`group w-full text-left rounded-xl px-4 py-3.5 border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-[#F2FAF5] border-[#018340]'
                          : 'bg-white border-[#DCEBE2] hover:bg-[#F8FBF9] hover:border-[#00A14E]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#E5F5EC] text-[#018340] flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block font-serif text-lg font-bold text-[#111C16]">
                            {city.region}
                          </span>
                          <span className="block text-xs text-[#4A5D52]">
                            {city.state}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#018340] group-hover:bg-[#00A14E] text-white text-xs font-semibold transition-colors">
                        Select
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
