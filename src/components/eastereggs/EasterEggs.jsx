import React, { useEffect, useState } from 'react';
import './eastereggs.css';

const EasterEggs = () => {
    const [showConfetti, setShowConfetti] = useState(false);
    const [devMode, setDevMode] = useState(false);
    const [sparkles, setSparkles] = useState(false);
    const [keysPressed, setKeysPressed] = useState([]);
    const [wordBuffer, setWordBuffer] = useState('');

    // Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    useEffect(() => {
        const handleKeyPress = (e) => {
            const key = e.key.toLowerCase();

            // Update keys pressed for Konami code
            const newKeys = [...keysPressed, key];
            if (newKeys.length > konamiCode.length) {
                newKeys.shift();
            }
            setKeysPressed(newKeys);

            // Check Konami code
            if (JSON.stringify(newKeys) === JSON.stringify(konamiCode)) {
                activateConfetti();
                setKeysPressed([]);
            }

            // Update word buffer for secret word detection
            const newBuffer = (wordBuffer + key).slice(-3);
            setWordBuffer(newBuffer);

            // Check for "dev" secret word
            if (newBuffer === 'dev') {
                activateDevMode();
                setWordBuffer('');
            }

            // Ctrl+Shift+K for sparkles
            if (e.ctrlKey && e.shiftKey && key === 'k') {
                activateSparkles();
            }
        };

        // Triple-click detection for logo
        let clickCount = 0;
        let clickTimer;

        const handleTripleClick = () => {
            clickCount++;
            clearTimeout(clickTimer);

            if (clickCount === 3) {
                activateRainbow();
                clickCount = 0;
            }

            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 500);
        };

        // Add event listeners
        window.addEventListener('keydown', handleKeyPress);
        const logo = document.querySelector('.header__title') || document.querySelector('h1');
        if (logo) {
            logo.addEventListener('click', handleTripleClick);
        }

        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            if (logo) {
                logo.removeEventListener('click', handleTripleClick);
            }
        };
    }, [keysPressed, wordBuffer]);

    const activateConfetti = () => {
        setShowConfetti(true);
        console.log('🎉 Konami Code Activated! 🎉');
        setTimeout(() => setShowConfetti(false), 5000);
    };

    const activateDevMode = () => {
        setDevMode(!devMode);
        console.log('👨‍💻 Developer Mode:', !devMode ? 'ACTIVATED' : 'DEACTIVATED');
        document.body.classList.toggle('dev-mode');
    };

    const activateSparkles = () => {
        setSparkles(true);
        console.log('✨ Sparkles Activated! ✨');
        setTimeout(() => setSparkles(false), 3000);
    };

    const activateRainbow = () => {
        console.log('🌈 Rainbow Mode Activated! 🌈');
        document.body.classList.add('rainbow-mode');
        setTimeout(() => {
            document.body.classList.remove('rainbow-mode');
        }, 5000);
    };

    // Generate confetti pieces
    const generateConfetti = () => {
        const pieces = [];
        for (let i = 0; i < 100; i++) {
            pieces.push(
                <div
                    key={i}
                    className="confetti"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 3}s`,
                        backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
                    }}
                />
            );
        }
        return pieces;
    };

    // Generate sparkles
    const generateSparkles = () => {
        const sparkleArray = [];
        for (let i = 0; i < 30; i++) {
            sparkleArray.push(
                <div
                    key={i}
                    className="sparkle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                    }}
                >
                    ✨
                </div>
            );
        }
        return sparkleArray;
    };

    return (
        <>
            {showConfetti && <div className="confetti-container">{generateConfetti()}</div>}
            {sparkles && <div className="sparkles-container">{generateSparkles()}</div>}
            {devMode && (
                <div className="dev-mode-indicator">
                    <span>👨‍💻 DEV MODE</span>
                </div>
            )}
        </>
    );
};

export default EasterEggs;
