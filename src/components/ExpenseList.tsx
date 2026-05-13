/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trash2, ShoppingBag, Coffee, Car, Film, Zap, MoreHorizontal, Briefcase, TrendingUp, Gift, Heart, GraduationCap, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case 'Salary': return <Briefcase className="w-5 h-5 text-indigo-400" />;
    case 'Investment': return <TrendingUp className="w-5 h-5 text-emerald-400" />;
    case 'Gift': return <Gift className="w-5 h-5 text-pink-400" />;
    case 'Food': return <Coffee className="w-5 h-5 text-orange-400" />;
    case 'Transport': return <Car className="w-5 h-5 text-blue-400" />;
    case 'Entertainment': return <Film className="w-5 h-5 text-purple-400" />;
    case 'Shopping': return <ShoppingBag className="w-5 h-5 text-rose-400" />;
    case 'Utilities': return <Zap className="w-5 h-5 text-yellow-400" />;
    case 'Rent': return <Home className="w-5 h-5 text-slate-400" />;
    case 'Education': return <GraduationCap className="w-5 h-5 text-indigo-300" />;
    case 'Health': return <Heart className="w-5 h-5 text-red-400" />;
    default: return <MoreHorizontal className="w-5 h-5 text-slate-500" />;
  }
};

export function ExpenseList({ transactions, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-20 opacity-30">
        <p className="text-sm font-medium tracking-widest uppercase text-slate-500">No history yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence initial={false}>
        {transactions.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="group"
          >
            <div className="p-4 bg-slate-900/40 border border-slate-800/60 rounded-2xl flex items-center justify-between shadow-[0_4px_20px_-4px_rgba(0,0,0,0.5)] hover:border-slate-700 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center border border-slate-700/50 shadow-inner">
                  <CategoryIcon category={t.category} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{t.title}</h4>
                  <p className="text-xs text-slate-500 font-medium">
                    {t.category} • {new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`font-bold text-lg ${t.type === 'Income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {t.type === 'Income' ? '+' : '-'}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <button
                  onClick={() => onDelete(t.id)}
                  className="p-2 rounded-xl bg-slate-800/50 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
