import React, { useState } from 'react';
import { ViewState } from './types';
import MaterialsView from './components/MaterialsView';
import MastersView from './components/MastersView';
import CalculatorView from './components/CalculatorView';
import HomeView from './components/HomeView';
import PostAdView from './components/PostAdView';
import { ShoppingBag, Users, Calculator, Hammer, Home, PlusCircle } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <HomeView onNavigate={setCurrentView} />;
      case ViewState.MATERIALS:
        return <MaterialsView />;
      case ViewState.MASTERS:
        return <MastersView />;
      case ViewState.CALCULATOR:
        return <CalculatorView />;
      case ViewState.POST_AD:
        return <PostAdView />;
      default:
        return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-4 py-3 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <Hammer size={24} />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
            Repair<span className="text-primary">Calc</span>
          </h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto min-h-[calc(100vh-140px)]">
        {renderContent()}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20 pb-safe">
        <div className="max-w-4xl mx-auto flex justify-between items-center px-2">
          <button
            onClick={() => setCurrentView(ViewState.HOME)}
            className={`flex flex-col items-center justify-center py-3 flex-1 min-w-[60px] transition-colors ${
              currentView === ViewState.HOME
                ? 'text-primary'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Home size={22} strokeWidth={currentView === ViewState.HOME ? 2.5 : 2} />
            <span className="text-[9px] sm:text-[10px] font-medium mt-1">Asosiy</span>
          </button>

          <button
            onClick={() => setCurrentView(ViewState.MATERIALS)}
            className={`flex flex-col items-center justify-center py-3 flex-1 min-w-[60px] transition-colors ${
              currentView === ViewState.MATERIALS
                ? 'text-primary'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <ShoppingBag size={22} strokeWidth={currentView === ViewState.MATERIALS ? 2.5 : 2} />
            <span className="text-[9px] sm:text-[10px] font-medium mt-1">Mollar</span>
          </button>

          {/* Central Post Button */}
          <button
            onClick={() => setCurrentView(ViewState.POST_AD)}
            className={`flex flex-col items-center justify-center -mt-6 p-2`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${
               currentView === ViewState.POST_AD ? 'bg-blue-700 ring-4 ring-blue-100' : 'bg-primary'
            }`}>
              <PlusCircle size={28} className="text-white" />
            </div>
            <span className={`text-[9px] sm:text-[10px] font-bold mt-1 ${currentView === ViewState.POST_AD ? 'text-primary' : 'text-slate-400'}`}>
              E'lon berish
            </span>
          </button>

          <button
            onClick={() => setCurrentView(ViewState.MASTERS)}
            className={`flex flex-col items-center justify-center py-3 flex-1 min-w-[60px] transition-colors ${
              currentView === ViewState.MASTERS
                ? 'text-primary'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Users size={22} strokeWidth={currentView === ViewState.MASTERS ? 2.5 : 2} />
            <span className="text-[9px] sm:text-[10px] font-medium mt-1">Ustalar</span>
          </button>

          <button
            onClick={() => setCurrentView(ViewState.CALCULATOR)}
            className={`flex flex-col items-center justify-center py-3 flex-1 min-w-[60px] transition-colors ${
              currentView === ViewState.CALCULATOR
                ? 'text-primary'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Calculator size={22} strokeWidth={currentView === ViewState.CALCULATOR ? 2.5 : 2} />
            <span className="text-[9px] sm:text-[10px] font-medium mt-1 text-center">Kalkulyator</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;