import React from 'react';
import { ViewState } from '../types';
import { ArrowRight, ShieldCheck, Home } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="pb-24 pt-4 px-4 space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold mb-2 leading-tight">Oson va sifatli<br/>uy quramiz</h2>
          <p className="text-blue-100 mb-6 text-sm max-w-[80%]">
            Qurilish mollari, ustalar va hisob-kitoblar - hammasi bitta ilovada.
          </p>
          <button 
            onClick={() => onNavigate(ViewState.MATERIALS)}
            className="bg-white text-blue-600 px-5 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 hover:bg-blue-50 transition-colors shadow-sm"
          >
            Boshlash <ArrowRight size={16} />
          </button>
        </div>
        
        {/* Background Decorations */}
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl" />
        <div className="absolute top-8 right-8 text-blue-400 opacity-20 rotate-12">
           <Home size={80} strokeWidth={1.5} />
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-700">
             <ShieldCheck size={20} />
          </div>
          <h3 className="font-bold text-lg text-slate-800">Biz haqimizda</h3>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">
          RepairCalc platformasi orqali siz uyingizni tez, arzon va sifatli qurishingiz mumkin. 
          Biz sizga eng yaxshi qurilish materiallarini topishda va malakali ustalarni tanlashda yordam beramiz.
        </p>
      </div>
    </div>
  );
};

export default HomeView;