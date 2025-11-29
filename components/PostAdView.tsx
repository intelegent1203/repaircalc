import React, { useState } from 'react';
import { Camera, MapPin, Phone, User, Tag, FileText, CheckCircle2, ChevronDown } from 'lucide-react';
import Button from './Button';

const REGIONS = [
  "Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", "Farg'ona", 
  "Jizzax", "Xorazm", "Namangan", "Navoiy", "Qashqadaryo", 
  "Qoraqalpog'iston", "Samarqand", "Sirdaryo", "Surxondaryo"
];

const PostAdView: React.FC = () => {
  const [adType, setAdType] = useState<'material' | 'master'>('material');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">E'lon qabul qilindi!</h2>
        <p className="text-slate-500 mb-8">
          Sizning e'loningiz moderatorlar tomonidan tekshirilgandan so'ng platformada chop etiladi.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">
          Yana e'lon berish
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-4 px-4 bg-slate-50 min-h-full">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">E'lon berish</h2>

      {/* Toggle Type */}
      <div className="flex bg-slate-200 p-1 rounded-xl mb-6">
        <button
          onClick={() => setAdType('material')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
            adType === 'material' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Qurilish Moli
        </button>
        <button
          onClick={() => setAdType('master')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
            adType === 'master' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Usta Xizmati
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Photo Upload */}
        <div className="bg-white p-6 rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 gap-3 hover:bg-slate-50 hover:border-primary transition-colors cursor-pointer">
          <Camera size={32} />
          <span className="text-sm font-medium">Rasm yuklash (ixtiyoriy)</span>
        </div>

        {/* Title / Name */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase mb-1">
            <User size={14} />
            {adType === 'material' ? 'Mahsulot nomi' : 'Ism familiya'}
          </label>
          <input 
            type="text" 
            required
            placeholder={adType === 'material' ? 'Masalan: Sement M-400' : 'Masalan: Eshmat Toshmatov'}
            className="w-full outline-none text-slate-800 font-medium placeholder:font-normal"
          />
        </div>

        {/* Category */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow relative">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase mb-1">
            <Tag size={14} />
            {adType === 'material' ? 'Mahsulot turi' : 'Usta mutaxassisligi'}
          </label>
          <select className="w-full outline-none text-slate-800 font-medium bg-transparent appearance-none relative z-10">
            {adType === 'material' ? (
              <>
                <option>Qurilish qorishmalari</option>
                <option>G'isht va Bloklar</option>
                <option>Tom yopish</option>
                <option>Santexnika</option>
                <option>Elektr</option>
              </>
            ) : (
              <>
                <option>Suvoqchi / Bo'yoqchi</option>
                <option>Santexnik</option>
                <option>Elektrik</option>
                <option>G'isht teruvchi</option>
                <option>Tom ustasi</option>
              </>
            )}
          </select>
          <ChevronDown className="absolute right-4 bottom-4 text-slate-400" size={18} />
        </div>

        {/* Region */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow relative">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase mb-1">
            <MapPin size={14} />
            Viloyat
          </label>
          <select className="w-full outline-none text-slate-800 font-medium bg-transparent appearance-none relative z-10">
            {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <ChevronDown className="absolute right-4 bottom-4 text-slate-400" size={18} />
        </div>

        {/* Price */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase mb-1">
            <Tag size={14} />
            Narx (so'm)
          </label>
          <input 
            type="text" 
            required
            placeholder="Masalan: 50 000"
            className="w-full outline-none text-slate-800 font-medium placeholder:font-normal"
          />
        </div>

        {/* Phone */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase mb-1">
            <Phone size={14} />
            Telefon raqam
          </label>
          <input 
            type="tel" 
            required
            placeholder="+998 90 123 45 67"
            className="w-full outline-none text-slate-800 font-medium placeholder:font-normal"
          />
        </div>

        {/* Description */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase mb-1">
            <FileText size={14} />
            Qo'shimcha ma'lumot
          </label>
          <textarea 
            rows={4}
            placeholder="Batafsil ma'lumot..."
            className="w-full outline-none text-slate-800 font-medium placeholder:font-normal resize-none"
          />
        </div>

        <Button type="submit" fullWidth disabled={loading} className="py-4 text-lg">
          {loading ? 'Yuborilmoqda...' : 'E\'lonni joylash'}
        </Button>
      </form>
    </div>
  );
};

export default PostAdView;