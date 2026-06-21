import { MoonStar } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useMoonRxStore } from "../store/useMoonRxStore";

export default function MoonMotivation() {
  const tapMoon = useMoonRxStore((state) => state.tapMoon);
  const showEasterEgg = useMoonRxStore((state) => state.showEasterEgg);
  const [message, setMessage] = useState("Every chapter completed matters.");

  return (
    <div className="relative overflow-hidden rounded-3xl border border-moon-300/20 bg-gradient-to-br from-moon-700/25 via-white/10 to-sky-300/10 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-moon-200 theme-light:text-moon-700">Moon Focus</p>
          <h2 className="mt-2 text-2xl font-semibold text-white theme-light:text-slate-950">{message}</h2>
          {showEasterEgg && (
            <p className="mt-3 rounded-2xl border border-moon-300/30 bg-white/10 p-3 text-sm text-moon-100 theme-light:text-slate-700">
              Built for someone who loves the moon and dreams big.
            </p>
          )}
        </div>
        <motion.button
          aria-label="Moon motivation"
          className="grid size-24 shrink-0 place-items-center rounded-full bg-moon-200 text-night-950 shadow-glow"
          whileTap={{ scale: 0.94 }}
          animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          onClick={() => setMessage(tapMoon())}
        >
          <MoonStar className="size-11" />
        </motion.button>
      </div>
    </div>
  );
}
