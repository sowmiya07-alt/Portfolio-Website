import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import './voicecommand.css';
import { BsMicFill, BsMicMuteFill } from 'react-icons/bs';

const VoiceCommand = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [feedback, setFeedback] = useState('');
    const [isSupported, setIsSupported] = useState(true);
    const recognitionRef = useRef(null);
    const navigate = useNavigate();
    const { toggleTheme } = useTheme();

    // Text-to-speech function
    const speak = (text) => {
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;

            window.speechSynthesis.speak(utterance);
        } else {
            console.warn('[VoiceCommand] Speech synthesis not supported');
        }
    };

    // Process command function wrapped in useCallback to avoid recreating on every render
    const processCommand = useCallback((command) => {
        // Speak what was heard
        speak(`You said: ${command}`);

        // Navigation commands
        if (command.includes('home')) {
            navigate('/');
            const message = 'Navigating to Home';
            setFeedback('✓ ' + message);
            speak(message);
        } else if (command.includes('about')) {
            navigate('/about');
            const message = 'Navigating to About';
            setFeedback('✓ ' + message);
            speak(message);
        } else if (command.includes('portfolio') || command.includes('project') || command.includes('work')) {
            navigate('/portfolio');
            const message = 'Navigating to Portfolio';
            setFeedback('✓ ' + message);
            speak(message);
        } else if (command.includes('experience') || command.includes('job') || command.includes('career')) {
            navigate('/experience');
            const message = 'Navigating to Experience';
            setFeedback('✓ ' + message);
            speak(message);
        } else if (command.includes('testimonial') || command.includes('review') || command.includes('feedback')) {
            navigate('/testimonials');
            const message = 'Navigating to Testimonials';
            setFeedback('✓ ' + message);
            speak(message);
        } else if (command.includes('contact') || command.includes('email') || command.includes('message')) {
            navigate('/contact');
            const message = 'Navigating to Contact';
            setFeedback('✓ ' + message);
            speak(message);
        }
        // Theme toggle
        else if (command.includes('theme') || command.includes('dark') || command.includes('light') || command.includes('mode')) {
            toggleTheme();
            const message = 'Theme toggled';
            setFeedback('✓ ' + message);
            speak(message);
        }
        // Music controls
        else if (command.includes('play') || command.includes('start music')) {
            const musicButton = document.querySelector('.music-player button');
            if (musicButton) musicButton.click();
            const message = 'Music playing';
            setFeedback('✓ ' + message);
            speak(message);
        } else if (command.includes('pause') || command.includes('stop music')) {
            const musicButton = document.querySelector('.music-player button');
            if (musicButton) musicButton.click();
            const message = 'Music paused';
            setFeedback('✓ ' + message);
            speak(message);
        }
        // Scroll to top
        else if (command.includes('top') || command.includes('up') || command.includes('scroll')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            const message = 'Scrolling to top';
            setFeedback('✓ ' + message);
            speak(message);
        }
        // Chatbot
        else if (command.includes('chat') || command.includes('bot') || command.includes('ai')) {
            const chatButton = document.querySelector('.chatbot-toggle') || document.querySelector('.chatbot-icon');
            if (chatButton) chatButton.click();
            const message = 'Opening chatbot';
            setFeedback('✓ ' + message);
            speak(message);
        }
        // Stop listening
        else if (command.includes('stop listening') || command.includes('exit') || command.includes('close')) {
            const message = 'Voice command deactivated';
            speak(message);
            setIsListening(false);
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        }
        // Help command
        else if (command.includes('help') || command.includes('what') || command.includes('command')) {
            const message = 'You can say: home, about, portfolio, contact, theme, or play music';
            setFeedback(message);
            speak(message);
        }
        else {
            const message = "I didn't catch that. Say help for commands.";
            setFeedback(message);
            speak(message);
        }

        // Clear feedback after 5 seconds (increased from 3 to account for speech)
        setTimeout(() => {
            setFeedback('');
            setTranscript('');
        }, 5000);
    }, [navigate, toggleTheme]);

    useEffect(() => {
        // Check if browser supports Speech Recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            console.warn('[VoiceCommand] Speech Recognition not supported in this browser.');
            setIsSupported(false);
            setFeedback('Voice commands not supported in this browser. Try Chrome or Edge.');
            return;
        }

        try {
            const recognitionInstance = new SpeechRecognition();
            recognitionInstance.continuous = true;
            recognitionInstance.interimResults = true;
            recognitionInstance.lang = 'en-US';

            recognitionInstance.onresult = (event) => {
                const current = event.resultIndex;
                const transcript = event.results[current][0].transcript.toLowerCase().trim();
                setTranscript(transcript);

                if (event.results[current].isFinal) {
                    processCommand(transcript);
                }
            };

            recognitionInstance.onerror = (event) => {
                console.error('[VoiceCommand] Speech recognition error:', event.error);

                // Provide specific error messages
                if (event.error === 'not-allowed' || event.error === 'permission-denied') {
                    setFeedback('Microphone permission denied. Please allow access.');
                } else if (event.error === 'no-speech') {
                    setFeedback('No speech detected. Try again.');
                } else if (event.error === 'network') {
                    setFeedback('Network error. Check your connection.');
                } else {
                    setFeedback(`Error: ${event.error}`);
                }

                setIsListening(false);
            };

            recognitionInstance.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognitionInstance;
        } catch (error) {
            console.error('[VoiceCommand] Failed to initialize speech recognition:', error);
            setIsSupported(false);
            setFeedback('Failed to initialize voice commands.');
        }

        // Cleanup function
        return () => {
            if (recognitionRef.current) {
                try {
                    recognitionRef.current.stop();
                } catch (error) {
                    console.error('[VoiceCommand] Error stopping recognition:', error);
                }
            }
        };
    }, [processCommand]);


    const toggleListening = () => {
        if (!recognitionRef.current) {
            console.warn('[VoiceCommand] Recognition not available!');
            setFeedback('Voice commands not supported');
            return;
        }

        if (isListening) {
            try {
                recognitionRef.current.stop();
                setIsListening(false);
                setTranscript('');
                setFeedback('');
            } catch (error) {
                console.error('[VoiceCommand] Error stopping recognition:', error);
                setFeedback('Error stopping voice command');
            }
        } else {
            try {
                recognitionRef.current.start();
                setIsListening(true);
                setFeedback('Listening...');
                setTranscript('');
                speak('Listening for your command');
            } catch (error) {
                console.error('[VoiceCommand] Error starting recognition:', error);
                setFeedback('Error starting voice command. May already be running.');
            }
        }
    };

    return (
        <div className="voice-command">
            <button
                className={`voice-command__button ${isListening ? 'listening' : ''}`}
                onClick={toggleListening}
                aria-label="Voice Commands"
                title="Click to activate voice commands"
            >
                {isListening ? <BsMicFill /> : <BsMicMuteFill />}
            </button>

            {(isListening || feedback || transcript) && (
                <div className="voice-command__feedback">
                    {transcript && <div className="transcript">"{transcript}"</div>}
                    {feedback && <div className="feedback">{feedback}</div>}
                </div>
            )}

            {!isSupported && (
                <div className="voice-command__unsupported">
                    Voice commands require Chrome or Edge browser
                </div>
            )}
        </div>
    );
};

export default VoiceCommand;
