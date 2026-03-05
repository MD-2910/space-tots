import React from 'react';
import mascotImg from '../assets/mascot.png';

const FloatingAstronaut = () => {
    return (
        <div className="fixed bottom-10 right-10 z-[100] pointer-events-none select-none md:block hidden">
            <div className="relative animate-float">
                {/* Glow Effect */}
                <div className="absolute -inset-10 bg-space-accent/20 rounded-full blur-3xl animate-pulse"></div>

                {/* The Astronaut Image */}
                <img
                    src={mascotImg}
                    alt="Floating Astronaut"
                    className="w-40 h-40 object-contain drop-shadow-[0_0_15px_rgba(160,108,213,0.5)]"
                />

                {/* Particle effects */}
                <div className="absolute top-0 right-0 w-2 h-2 bg-white rounded-full animate-ping delay-100"></div>
                <div className="absolute bottom-4 left-0 w-1.5 h-1.5 bg-space-accent rounded-full animate-ping delay-500"></div>
            </div>
        </div>
    );
};

export default FloatingAstronaut;
