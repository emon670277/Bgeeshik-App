import React, { useState, useRef } from 'react';
import { Transaction, AdminUser } from '../types';
import { Wallet, TrendingUp, TrendingDown, Plus, Trash2, Download, FileText, Printer, CheckCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface EconomySectionProps {
  transactions: Transaction[];
  currentAdmin: AdminUser | null;
  onAddTransaction: (tx: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export const EconomySection: React.FC<EconomySectionProps> = ({
  transactions,
  currentAdmin,
  onAddTransaction,
  onDeleteTransaction,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'income' | 'expense'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // New Transaction Form
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [amount, setAmount] = useState<number>(5000);
  const [donorOrReceiver, setDonorOrReceiver] = useState('');
  const [date, setDate] = useState('২০২৬-০২-২০');
  const [category, setCategory] = useState('অনুদান');
  const [notes, setNotes] = useState('');

  const voucherRef = useRef<HTMLDivElement>(null);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const totalSurplus = totalIncome - totalExpense;

  const filteredTransactions = transactions.filter(t => {
    if (activeTab === 'income') return t.type === 'income';
    if (activeTab === 'expense') return t.type === 'expense';
    return true;
  });

  const handleCreateTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || !donorOrReceiver) return;

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      title,
      type,
      amount: Number(amount),
      donorOrReceiver,
      date,
      category,
      notes
    };

    onAddTransaction(newTx);
    setTitle('');
    setAmount(1000);
    setDonorOrReceiver('');
    setNotes('');
    setIsAddModalOpen(false);
  };

  const handleDownloadPDF = async () => {
    if (!voucherRef.current) return;
    try {
      setIsGeneratingPdf(true);
      const canvas = await html2canvas(voucherRef.current, {
        scale: 2,
        useCORS: true,
        logging: false
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('Bagishik_Income_Expense_Voucher.pdf');
    } catch (err) {
      console.error(err);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-2">
            <Wallet className="w-4 h-4" />
            <span>আর্থিক স্বচ্ছতা ও অডিট</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">অর্থনৈতিক ও হিসাব-নিকাশ সেকশন</h2>
          <p className="text-purple-100 text-xs sm:text-sm mt-1">
            সংগঠনের সকল আয়, ব্যয়, উদ্বৃত্ত তহবিল এবং প্রফেশনাল ভাউচার ও পিডিএফ ডাউনলোড
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPdf}
            className="px-5 py-2.5 bg-white text-purple-700 hover:bg-purple-50 font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{isGeneratingPdf ? 'তৈরি হচ্ছে...' : 'পিডিএফ ভাউচার ডাউনলোড'}</span>
          </button>

          {currentAdmin && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>হিসাব যুক্ত করুন</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl border border-emerald-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">টোটাল আয় (Total Income)</span>
            <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            ৳ {totalIncome.toLocaleString()}
          </h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl border border-red-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">টোটাল ব্যয় (Total Expense)</span>
            <div className="p-2.5 bg-red-100 dark:bg-red-950 text-red-600 rounded-xl">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-red-600 dark:text-red-400">
            ৳ {totalExpense.toLocaleString()}
          </h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl border border-purple-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">টোটাল উদ্বৃত্ত (Surplus Balance)</span>
            <div className="p-2.5 bg-purple-100 dark:bg-purple-950 text-purple-600 rounded-xl">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">
            ৳ {totalSurplus.toLocaleString()}
          </h3>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs transition ${
            activeTab === 'all' ? 'bg-purple-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          সকল হিসাব ({transactions.length})
        </button>
        <button
          onClick={() => setActiveTab('income')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs transition ${
            activeTab === 'income' ? 'bg-emerald-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          আয় হিসাব ({transactions.filter(t => t.type === 'income').length})
        </button>
        <button
          onClick={() => setActiveTab('expense')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs transition ${
            activeTab === 'expense' ? 'bg-red-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          ব্যয় হিসাব ({transactions.filter(t => t.type === 'expense').length})
        </button>
      </div>

      {/* Hidden / Visible Printable Voucher Container for PDF generation */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-purple-100 dark:border-gray-700">
        <div ref={voucherRef} className="p-8 bg-white text-gray-900 space-y-6">
          
          {/* Voucher Header with Logo, Organization Name, Location, Contact */}
          <div className="border-b-2 border-orange-500 pb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white flex items-center justify-center font-bold text-3xl shadow-lg">
                ॐ
              </div>
              <div>
                <h2 className="text-2xl font-black text-orange-600">বাগীশিক উ.মা সংসদ</h2>
                <p className="text-xs text-gray-600 font-medium">শ্রীমঙ্গল, মৌলভীবাজার, বাংলাদেশ</p>
                <p className="text-xs text-gray-500">হটলাইন: ০১৭িল১২২৩৩৪৪ | ইমেইল: info@bagishik.org</p>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-800 font-extrabold rounded-full text-xs">
                অফিসিয়াল ভাউচার ও অডিট রিপোর্ট
              </span>
              <p className="text-xs text-gray-500 mt-1">তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
            </div>
          </div>

          <div className="text-center py-2">
            <h3 className="text-xl font-extrabold text-gray-900 underline decoration-orange-500 underline-offset-8">
              বাগীশিক উ.মা সংসদ - আয় ও ব্যয়ের পূর্ণাঙ্গ হিসাব বিবরণী
            </h3>
          </div>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-[11px] font-bold text-gray-700 uppercase tracking-wider">
                  <th className="py-3 px-4 border border-gray-200">তারিখ</th>
                  <th className="py-3 px-4 border border-gray-200">খাত / বিবরণ</th>
                  <th className="py-3 px-4 border border-gray-200">দাতা / প্রাপক</th>
                  <th className="py-3 px-4 border border-gray-200">ধরন</th>
                  <th className="py-3 px-4 border border-gray-200 text-right">পরিমাণ (টাকা)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs font-medium">
                {filteredTransactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 border border-gray-200 text-gray-600">{tx.date}</td>
                    <td className="py-3 px-4 border border-gray-200 font-bold text-gray-900">
                      {tx.title}
                      {tx.notes && <div className="text-[10px] text-gray-500 font-normal">{tx.notes}</div>}
                    </td>
                    <td className="py-3 px-4 border border-gray-200 text-gray-700">{tx.donorOrReceiver}</td>
                    <td className="py-3 px-4 border border-gray-200">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        tx.type === 'income' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {tx.type === 'income' ? 'আয় (Income)' : 'ব্যয় (Expense)'}
                      </span>
                    </td>
                    <td className={`py-3 px-4 border border-gray-200 text-right font-bold ${
                      tx.type === 'income' ? 'text-emerald-700' : 'text-red-700'
                    }`}>
                      {tx.type === 'income' ? '+' : '-'} ৳ {tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Voucher Summary Footer */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <div>
              <p className="font-semibold text-gray-700">মোট আয়: <span className="text-emerald-600 font-bold">৳ {totalIncome.toLocaleString()}</span></p>
              <p className="font-semibold text-gray-700">মোট ব্যয়: <span className="text-red-600 font-bold">৳ {totalExpense.toLocaleString()}</span></p>
            </div>
            <div className="text-right">
              <p className="text-base font-extrabold text-gray-900">
                অবশিষ্ট উদ্বৃত্ত তহবিল: <span className="text-purple-700 font-black">৳ {totalSurplus.toLocaleString()}</span>
              </p>
            </div>
          </div>

          <div className="pt-8 flex justify-between items-center text-xs text-gray-500 border-t border-gray-200">
            <div>সভাপতি / সাধারণ সম্পাদকের স্বাক্ষর</div>
            <div>কোষাধ্যক্ষ স্বাক্ষর</div>
            <div>অডিটর স্বাক্ষর</div>
          </div>

        </div>
      </div>

      {/* Add Transaction Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-purple-200">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white text-center">
              <h3 className="text-xl font-bold">নতুন হিসাব (আয়/ব্যয়) যুক্ত করুন</h3>
            </div>
            <form onSubmit={handleCreateTransaction} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">হিসাবের বিবরণ / টাইটেল</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="যেমন: বার্ষিক চাঁদা সংগ্রহ" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ধরন</label>
                  <select value={type} onChange={e => setType(e.target.value as any)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm">
                    <option value="income">আয় (Income)</option>
                    <option value="expense">ব্যয় (Expense)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">টাকার পরিমাণ (৳)</label>
                  <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">দাতা বা প্রাপক (Donor / Receiver)</label>
                <input type="text" value={donorOrReceiver} onChange={e => setDonorOrReceiver(e.target.value)} placeholder="নাম বা প্রতিষ্ঠান" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">তারিখ</label>
                  <input type="text" value={date} onChange={e => setDate(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ক্যাটাগরি</label>
                  <input type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" required />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">নোট (ঐচ্ছিক)</label>
                <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="বিশেষ দ্রষ্টব্য" className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border rounded-xl text-sm" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-2.5 bg-gray-200 rounded-xl text-sm">বাতিল</button>
                <button type="submit" className="flex-1 py-2.5 bg-purple-600 text-white font-semibold rounded-xl text-sm">সংরক্ষণ করুন</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
