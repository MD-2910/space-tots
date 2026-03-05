import React from 'react';

const Stars = () => {
    return (
        <div className="stars-container">
            {[...Array(50)].map((_, i) => (
                <div
                    key={i}
                    className="star"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        '--duration': `${2 + Math.random() * 4}s`,
                        '--opacity': Math.random()
                    }}
                />
            ))}
        </div>
    );
};

export default Stars;
