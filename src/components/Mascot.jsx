import React from 'react';
import mascotImg from '../assets/mascot.png';

const Mascot = ({ size = 'w-48 md:w-64', className = '' }) => {

    return (
        <div className={`relative ${size} ${className} animate-float`}>
            {/* Custom Mascot Image - Hopperz N Jumperz branding */}
            <div className="relative group">
                <div className="absolute -inset-4 bg-space-accent/10 rounded-full blur-2xl md:blur-3xl group-hover:bg-space-accent/20 transition-all duration-500 animate-pulse"></div>
                <img
                    src={mascotImg}
                    alt="HNJ Mascot"
                    className="relative w-full h-full object-contain drop-shadow-[0_0_20px_rgba(160,108,213,0.3)] transition-transform duration-700 hover:scale-105"
                />

                {/* Floating Elements (Butterflies/Stars effect) */}
                <div className="absolute -top-4 -right-4 w-6 h-6 md:w-8 md:h-8 bg-space-accent/40 rounded-full blur-lg animate-pulse delay-700"></div>
                <div className="absolute bottom-10 -left-6 w-4 h-4 md:w-6 md:h-6 bg-pink-500/30 rounded-full blur-md animate-bounce delay-1000"></div>
            </div>
        </div>
    );
};

export default Mascot;
