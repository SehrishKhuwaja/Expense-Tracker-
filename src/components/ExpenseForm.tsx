/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Plus, X, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import React, { useState } from 'react';
import { CATEGORIES, Category, TransactionType } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ExpenseFormProps {
  onAdd: (transaction: { title: string; amount: number; category: Category; type: TransactionType }) => void;
}

export function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Other');
  const [type, setType] = useState<TransactionType>('Expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    onAdd({
      title,
      amount: parseFloat(amount),
      category,
      type,
    });

    setTitle('');
    setAmount('');
    setCategory('Other');
    setType('Expense');
    setIsOpen(false);
  };

  return (
    <div className="relative z-20">
      <AnimatePresence>
        {!isOpen && (
          <motion.div className="flex flex-col gap-4">
            <motion.button
              layoutId="form"
              onClick={() => setIsOpen(true)}
              className="w-full h-20 rounded-2xl bg-indigo-600 border-b-4 border-indigo-800 flex items-center justify-center font-bold text-white hover:border-b-2 hover:translate-y-[2px] transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
            >
              <Plus className="mr-2" /> Add Transaction
            </motion.button>
          </motion.div>
        )}

        {isOpen && (
          <motion.div
            layoutId="form"
            className="w-full p-8 rounded-[40px] bg-slate-900 border border-white/10 shadow-3xl overflow-hidden relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-white">Log Transaction</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setType('Expense')}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-xs uppercase tracking-widest ${
                    type === 'Expense' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <ArrowDownCircle className="w-4 h-4" /> Expense
                </button>
                <button
                  type="button"
                  onClick={() => setType('Income')}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold text-xs uppercase tracking-widest ${
                    type === 'Income' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <ArrowUpCircle className="w-4 h-4" /> Income
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block ml-1">Details</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={type === 'Expense' ? "Rent, Groceries, etc." : "Salary, Bonus, etc."}
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500/50 transition-colors text-white font-medium placeholder-slate-600"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block ml-1">Amount</label>
                  <div className="relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                    <input
                      type="number"
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-slate-950/50 border border-white/10 rounded-2xl pl-10 pr-6 py-4 outline-none focus:border-indigo-500/50 transition-colors text-white font-mono font-bold"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block ml-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500/50 transition-colors text-white font-medium appearance-none"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat} className="bg-slate-950">{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                type="submit"
                className={`w-full h-16 rounded-2xl font-bold text-white shadow-xl transition-all flex items-center justify-center gap-2 mt-4 active:scale-95 border-b-4 ${
                  type === 'Expense' ? 'bg-rose-500 border-rose-700 shadow-rose-500/20' : 'bg-emerald-500 border-emerald-700 shadow-emerald-500/20'
                }`}
              >
                Log {type}
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
