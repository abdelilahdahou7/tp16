import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ACCOUNTS } from '../graphql/queries';
import AccountCard from './AccountCard';
import { Loader2, AlertCircle } from 'lucide-react';

const AccountList = () => {
    const { loading, error, data } = useQuery(GET_ACCOUNTS);

    if (loading) return (
        <div className="flex items-center justify-center p-12">
            <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
        </div>
    );

    if (error) return (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3">
            <AlertCircle className="w-5 h-5" />
            <p>Erreur: {error.message}</p>
        </div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.allComptes.map((compte) => (
                <AccountCard key={compte.id} compte={compte} />
            ))}
        </div>
    );
};

export default AccountList;
