import React from 'react';
import { useData } from '../context/DataContext';

const ClassFilter = ({ selected, onChange }) => {
    const { CLASSES } = useData();

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            <button
                onClick={() => onChange('all')}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${selected === 'all'
                        ? 'bg-space-accent text-white border-space-accent shadow-[0_0_10px_rgba(160,108,213,0.5)]'
                        : 'bg-space-dark/50 text-gray-400 border-white/10 hover:text-white hover:border-white/30'
                    }`}
            >
                All Missions
            </button>
            {CLASSES.map(cls => (
                <button
                    key={cls.id}
                    onClick={() => onChange(cls.id)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${selected === cls.id
                            ? 'bg-space-accent text-white border-space-accent shadow-[0_0_10px_rgba(160,108,213,0.5)]'
                            : 'bg-space-dark/50 text-gray-400 border-white/10 hover:text-white hover:border-white/30'
                        }`}
                >
                    {cls.name}
                </button>
            ))}
        </div>
    );
};

export default ClassFilter;
