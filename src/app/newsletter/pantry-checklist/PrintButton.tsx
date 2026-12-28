'use client';

import { motion } from 'framer-motion';

export default function PrintButton() {
    return (
        <motion.button
            type="button"
            onClick={() => window.print()}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="print:hidden inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white"
            style={{ background: '#D97706', boxShadow: '0 10px 24px rgba(217,119,6,0.3)', fontFamily: "'DM Sans', sans-serif" }}
        >
            🖨️ Print or save as PDF
        </motion.button>
    );
}
