import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ACCOUNTS } from '../graphql/queries';
import { Plus, Wallet } from 'lucide-react';

const CreateAccountForm = () => {
    const [formData, setFormData] = useState({
        solde: '',
        dateCreation: new Date().toISOString().split('T')[0],
        type: 'COURANT'
    });

    const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
        refetchQueries: [{ query: GET_ACCOUNTS }],
        onCompleted: () => setFormData({ ...formData, solde: '' })
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        saveCompte({
            variables: {
                compte: {
                    solde: parseFloat(formData.solde),
                    dateCreation: formData.dateCreation,
                    type: formData.type
                }
            }
        });
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                    <Wallet className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Nouveau Compte</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Type de Compte</label>
                    <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all"
                    >
                        <option value="COURANT">Courant</option>
                        <option value="EPARGNE">Epargne</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Solde Initial</label>
                    <input
                        type="number"
                        step="0.01"
                        required
                        value={formData.solde}
                        onChange={(e) => setFormData({ ...formData, solde: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all"
                        placeholder="0.00"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Date de Création</label>
                    <input
                        type="date"
                        required
                        value={formData.dateCreation}
                        onChange={(e) => setFormData({ ...formData, dateCreation: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 "
                >
                    {loading ? 'Création...' : (
                        <>
                            <Plus className="w-5 h-5" />
                            Créer le compte
                        </>
                    )}
                </button>
                {error && <p className="text-red-400 text-sm mt-2">Error: {error.message}</p>}
            </form>
        </div>
    );
};

export default CreateAccountForm;
