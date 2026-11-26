import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function ActivityCard({
  title,
  description,
  to,
  bgColor,
  accentColor,
  icon: Icon,
  illustration,
  tilt = '0deg',
}) {
  const navigate = useNavigate();

  const handleGo = () => {
    soundFX.splash();
    navigate(to);
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      style={{ backgroundColor: bgColor, transform: `rotate(${tilt})` }}
      className="relative rounded-[32px] border-4 border-[#34304B] p-6 flex flex-col justify-between card-cartoon overflow-hidden"
    >
      {/* Decorative blob */}
      <div
        style={{ backgroundColor: accentColor }}
        className="absolute -top-10 -right-10 w-36 h-36 rounded-full opacity-25 pointer-events-none"
      />

      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <motion.div
            animate={{ rotate: [0, -6, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: accentColor }}
            className="w-14 h-14 rounded-2xl border-3 border-[#34304B] flex items-center justify-center shadow-[0_4px_0_#34304B]"
          >
            {Icon && <Icon className="w-7 h-7 text-[#34304B]" />}
          </motion.div>

          <div className="flex-1 flex justify-end">{illustration}</div>
        </div>

        <h3 className="font-display font-bold text-2xl text-[#34304B] leading-tight">{title}</h3>
        <p className="mt-2 text-base font-semibold text-[#4E4869] leading-relaxed">{description}</p>
      </div>

      <button
        type="button"
        onClick={handleGo}
        style={{ backgroundColor: accentColor }}
        className="mt-6 w-full py-3.5 px-5 rounded-2xl border-3 border-[#34304B] font-display font-bold text-base text-[#34304B] flex items-center justify-center gap-2 btn-cartoon cursor-pointer"
      >
        <span>Start Playing</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </motion.div>
  );
}
