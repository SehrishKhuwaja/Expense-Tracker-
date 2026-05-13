/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Transaction, Category, TransactionType } from './types';
import { SummaryCard } from './components/SummaryCard';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, List, Sparkles, Filter, Calendar } from 'lucide-react';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('prism_transactions', []);
  const [filter, setFilter] = useState<'All' | 'Income' | 'Expense'>('All');

  const handleAddTransaction = (newTransactionData: { title: string; amount: number; category: Category; type: TransactionType }) => {
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: Math.random().toString(36).substr(2, 9),
      date: Date.now(),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'Income')
    .reduce((acc, curr) => acc + curr.amount, 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'Expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'All') return true;
    return t.type === filter;
  });

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[150px] rounded-full" />
        <div className="absolute top-[30%] right-[-10%] w-[50%] h-[50%] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-8 py-10 relative">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-[32px] font-bold tracking-tight text-white">Prism Finance</h1>
            <p className="text-slate-500 text-sm font-medium mt-1 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Notion Style Tracker • {new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="flex gap-4">
            <div className="bg-slate-900/50 border border-slate-800 p-2 rounded-2xl flex items-center gap-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <span className="font-bold text-white text-sm">JD</span>
              </div>
              <div className="pr-2 hidden sm:block">
                <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest leading-none">Personal Workspace</p>
                <p className="text-sm font-bold text-white mt-1">LifeCanvas</p>
              </div>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Dashboard Panel */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <SummaryCard totalIncome={totalIncome} totalExpense={totalExpense} />
            <ExpenseForm onAdd={handleAddTransaction} />
          </div>

          {/* Activity Panel */}
          <div className="md:col-span-5 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white tracking-tight">Recent Activity</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => setFilter('All')}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                    filter === 'All' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  All
                </button>
                <button 
                  onClick={() => setFilter('Income')}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                    filter === 'Income' ? 'bg-emerald-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  In
                </button>
                <button 
                  onClick={() => setFilter('Expense')}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                    filter === 'Expense' ? 'bg-rose-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Out
                </button>
              </div>
            </div>
            
            <div className="flex-1 min-h-[400px]">
              <ExpenseList transactions={filteredTransactions} onDelete={handleDeleteTransaction} />
            </div>
          </div>
        </main>

        {/* Global Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Transactions', value: transactions.length, icon: List },
            { label: 'Monthly Growth', value: '+12.5%', icon: Calendar },
            { label: 'Cloud Sync', value: 'Active', icon: Sparkles },
          ].map((stat) => (
            <div key={stat.label} className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl flex items-center gap-4 group hover:bg-slate-900/60 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <stat.icon className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{stat.label}</p>
                <p className="text-lg font-bold text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-900 text-center">
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.3em]">
            Prism Finance • LifeCanvas Edition • 2026
          </p>
        </footer>
      </div>
    </div>
  );
}
