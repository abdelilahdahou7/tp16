import React from 'react';
import Navbar from './components/Navbar';
import AccountList from './components/AccountList';
import CreateAccountForm from './components/CreateAccountForm';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative selection:bg-emerald-500/30">
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <Navbar />
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-2/3 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">
                Vos Comptes
              </h2>
            </div>
            <AccountList />
          </div>
          <div className="w-full lg:w-1/3 sticky top-24">
            <div className="space-y-6">
              <CreateAccountForm />
              {/* Placeholder for Stats or other widgets */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
