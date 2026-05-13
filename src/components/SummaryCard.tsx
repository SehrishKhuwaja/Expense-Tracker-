/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

interface SummaryCardProps {
  totalIncome: number;
  totalExpense: number;
}

export function SummaryCard({ totalIncome, totalExpense }: SummaryCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const balance = totalIncome - totalExpense;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000 py-6 relative">
      {/* Decorative shadows */}
      <div className="absolute inset-x-12 bottom-0 h-4 bg-blue-500/10 blur-2xl rounded-full" />
      
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        className="w-full relative h-[320px] bg-slate-900/60 backdrop-blur-md rounded-[32px] border border-white/10 p-10 flex flex-col justify-between shadow-2xl overflow-hidden group"
      >
        {/* Animated Background Shine */}
        <div className="absolute -inset-20 bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl opacity-50 pointer-events-none group-hover:opacity-80 transition-opacity" />

        <div style={{ transform: "translateZ(50px)" }} className="z-10 flex justify-between items-start">
          <div>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
              Financial Overview
            </span>
            <div className="mt-4">
              <p className="text-slate-400 text-xs font-medium uppercase truncate tracking-wider mb-1">Current Balance</p>
              <h2 className="text-5xl font-bold text-white tracking-tighter">
                ${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h2>
            </div>
          </div>
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <Wallet className="w-6 h-6 text-indigo-400" />
          </div>
        </div>

        <div style={{ transform: "translateZ(80px)" }} className="z-10 grid grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 shadow-[inset_0_2px_4px_rgba(255,255,255,0.02)]">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <p className="text-[10px] font-bold text-emerald-400/80 uppercase tracking-widest">Income</p>
            </div>
            <p className="text-2xl font-bold text-white">
              ${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/10 shadow-[inset_0_2px_4px_rgba(255,255,255,0.02)]">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-3 h-3 text-rose-400" />
              <p className="text-[10px] font-bold text-rose-400/80 uppercase tracking-widest">Expenses</p>
            </div>
            <p className="text-2xl font-bold text-white">
              ${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
