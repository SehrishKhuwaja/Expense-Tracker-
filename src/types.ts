/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TransactionType = 'Income' | 'Expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: number; // timestamp
}

export type Category = 
  | 'Salary' | 'Investment' | 'Gift' | 'Other' // Income
  | 'Food' | 'Transport' | 'Entertainment' | 'Shopping' | 'Utilities' | 'Rent' | 'Education' | 'Health'; // Expense

export const CATEGORIES: Category[] = [
  'Salary', 'Investment', 'Gift',
  'Food', 'Transport', 'Entertainment', 'Shopping', 'Utilities', 'Rent', 'Education', 'Health',
  'Other'
];
