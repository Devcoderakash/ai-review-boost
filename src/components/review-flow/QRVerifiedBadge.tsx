import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function QRVerifiedBadge() {
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.1, type: "spring", stiffness: 120 }}
      className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success shadow-soft backdrop-blur-sm"
    >
      <ShieldCheck className="h-3.5 w-3.5" />
      <span>Verified QR Scan</span>
    </motion.div>
  );
}
