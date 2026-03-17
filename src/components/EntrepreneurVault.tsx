import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Wallet, Plus, TrendingUp } from 'lucide-react';

export const EntrepreneurVault: React.FC = () => {
  const { stats, addVaultTransaction } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!isNaN(numAmount) && numAmount > 0 && description.trim()) {
      addVaultTransaction(numAmount, description.trim());
      setAmount('');
      setDescription('');
      setIsOpen(false);
    }
  };

  return (
    <div className="relative">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 glass-card glass-card-hover p-3 cursor-pointer"
      >
        <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
          <Wallet className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Girişimci Kasası</p>
          <p className="text-lg font-bold text-emerald-400">
            {stats.vaultBalance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
          </p>
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="p-4 border-b border-zinc-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Kasa İşlemleri
            </h3>
            <p className="text-xs text-zinc-400 mt-1">Her 100 ₺ için +10 GP kazanırsın.</p>
          </div>
          
          <form onSubmit={handleAdd} className="p-4 space-y-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Tutar (₺)</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                placeholder="Örn: 500"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Açıklama</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                placeholder="Örn: Hansewasserfilter satışı"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Bütçe Ekle
            </button>
          </form>

          {stats.vaultHistory.length > 0 && (
            <div className="p-4 border-t border-zinc-800 bg-zinc-950/50 max-h-40 overflow-y-auto">
              <h4 className="text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">Son İşlemler</h4>
              <div className="space-y-2">
                {stats.vaultHistory.slice(0, 5).map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center text-sm">
                    <span className="text-zinc-300 truncate pr-2">{tx.description}</span>
                    <span className="text-emerald-400 font-medium whitespace-nowrap">+{tx.amount} ₺</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
