import React from 'react';
import { CreditCard, Calendar, TrendingUp } from 'lucide-react';

const AccountCard = ({ compte }) => {
    const isEpargne = compte.type === 'EPARGNE';

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10">
            <div className={`absolute inset-0 bg-gradient-to-br ${isEpargne ? 'from-purple-500/10 to-blue-500/10' : 'from-emerald-500/10 to-cyan-500/10'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            <div className="relative p-6">
                <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${isEpargne ? 'bg-purple-500/20 text-purple-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                        <CreditCard className="w-6 h-6" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${isEpargne ? 'border-purple-500/30 text-purple-300 bg-purple-500/10' : 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10'}`}>
                        {compte.type}
                    </span>
                </div>

                <div className="mb-6">
                    <p className="text-slate-400 text-sm mb-1">Solde Disponible</p>
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                        {compte.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'MAD' })}
                    </h3>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-400 border-t border-slate-800 pt-4">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{compte.dateCreation}</span>
                    </div>
                    <div className="flex items-center gap-1.5 ml-auto">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        <span className="text-emerald-500">+2.4%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountCard;
