import React from 'react';
import { Landmark } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-gradient-to-tr from-emerald-500 to-cyan-500 p-2 rounded-lg">
                        <Landmark className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        BanqueGraphQL
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    {/* Future connectivity status or user profile */}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
