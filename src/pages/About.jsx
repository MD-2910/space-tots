import React from 'react';
import { useData } from '../context/DataContext';
import { Info } from 'lucide-react';

const About = () => {
    const { schoolInfo } = useData();

    return (
        <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="glass-panel p-8 md:p-12 w-full r">
                <div className="flex items-center gap-3 mb-6 justify-center sm:justify-start">
                    <Info className="text-space-accent" size={32} />
                    <h1 className="text-2xl md:text-3xl font-bold font-display uppercase tracking-wider">About Our Academy</h1>
                </div>
                
                <div className="bg-white/5 rounded-xl p-6 border border-white/5">
                    {schoolInfo ? (
                         <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white max-w-none whitespace-pre-wrap">
                            {schoolInfo.content}
                         </div>
                    ) : (
                        <div className="flex justify-center items-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-space-accent"></div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default About;
