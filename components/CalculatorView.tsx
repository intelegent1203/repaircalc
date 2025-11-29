
import React, { useState } from 'react';
import { calculateConstructionCost } from '../services/geminiService';
import { CalculationResult } from '../types';
import Button from './Button';
import { Calculator, CheckCircle2, AlertCircle, Loader2, Package, Layers } from 'lucide-react';

const CalculatorView: React.FC = () => {
  const [area, setArea] = useState<number | ''>('');
  const [type, setType] = useState('Yangi uy qurish (Noldan)');
  const [quality, setQuality] = useState('O\'rtacha');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!area) return;

    setLoading(true);
    setResult(null);

    try {
      const data = await calculateConstructionCost(Number(area), type, quality);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-24 pt-4 px-4 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Calculator className="text-primary" />
          Qurilish Kalkulyatori
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Kvadrat metrni kiriting va kerakli materiallar miqdori hamda xarajatlarni aniqlang.
        </p>
      </div>

      <form onSubmit={handleCalculate} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-4 mb-8">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Maydon (kvadrat metr)
          </label>
          <input
            type="number"
            required
            min="1"
            className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            placeholder="Masalan: 100"
            value={area}
            onChange={(e) => setArea(Number(e.target.value) || '')}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Ish turi
          </label>
          <select
            className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary outline-none bg-white"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <optgroup label="Umumiy Qurilish">
              <option>Yangi uy qurish (Noldan)</option>
              <option>Kapital ta'mirlash (Pod klyuch)</option>
              <option>Kosmetik ta'mirlash</option>
            </optgroup>
            <optgroup label="Asosiy konstruksiya">
              <option>Poydevor quyish (Fundament)</option>
              <option>Devor ko'tarish (G'isht/Blok)</option>
              <option>Tom yopish (Krovlya)</option>
              <option>Fasad ishlari (Travertin, Suvoq)</option>
            </optgroup>
            <optgroup label="Ichki ishlar">
              <option>Ichki suvoq va Bo'yoq (Malyarka)</option>
              <option>Elektr montaj ishlari</option>
              <option>Santexnika va Isitish tizimlari</option>
              <option>Kafel va Bruschatka terish</option>
              <option>Shift va Gipsokarton ishlari</option>
              <option>Pol quyish (Styajka) va Laminat</option>
            </optgroup>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Sifat darajasi
          </label>
          <div className="grid grid-cols-3 gap-2">
            {['Ekonom', 'O\'rtacha', 'Premium'].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuality(q)}
                className={`py-2 px-1 text-sm rounded-lg border transition-all ${
                  quality === q
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" fullWidth disabled={loading || !area}>
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin" size={20} /> Hisoblanmoqda...
            </span>
          ) : (
            'Hisoblash'
          )}
        </Button>
      </form>

      {result && (
        <div className="space-y-6 animate-fade-in">
          {/* Total Cost Section */}
          <div className="bg-slate-800 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-slate-400 text-sm font-medium mb-1">Tahminiy jami xarajat</h3>
              <p className="text-3xl font-bold">
                {result.totalCost.toLocaleString()} {result.currency}
              </p>
            </div>
             <Layers className="absolute right-[-20px] bottom-[-20px] text-slate-700 opacity-20" size={120} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
              <p className="text-orange-600 text-xs font-bold uppercase tracking-wider mb-1">Materiallar puli</p>
              <p className="text-lg font-bold text-slate-800">{result.materialsCost.toLocaleString()}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">Usta haqi</p>
              <p className="text-lg font-bold text-slate-800">{result.laborCost.toLocaleString()}</p>
            </div>
          </div>

          {/* New Section: Material Quantities */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-primary/5 p-4 border-b border-primary/10 flex items-center gap-2">
              <Package className="text-primary" size={20} />
              <h3 className="font-bold text-slate-800">Kerakli Materiallar (Tahminiy)</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {result.materialList && result.materialList.length > 0 ? (
                result.materialList.map((mat, idx) => (
                  <div key={idx} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                    <span className="font-medium text-slate-700">{mat.name}</span>
                    <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full text-sm">
                      {mat.amount.toLocaleString()} {mat.unit}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-slate-500">
                  Materiallar ro'yxati shakllanmadi.
                </div>
              )}
            </div>
          </div>

          {/* Advice Section */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-500" />
              Tavsiyalar
            </h4>
            <div className="bg-slate-50 p-3 rounded-lg flex gap-3 items-start">
              <AlertCircle size={20} className="text-secondary shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 italic">"{result.advice}"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalculatorView;
