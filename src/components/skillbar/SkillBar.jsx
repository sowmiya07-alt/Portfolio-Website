import React, { useState, useEffect, useRef } from 'react';
import './skillbar.css';

const SkillBar = ({ skill, percentage, icon: Icon }) => {
    const [width, setWidth] = useState(0);
    const barRef = useRef(null);

    useEffect(() => {
        // Trigger animation when component mounts
        const timer = setTimeout(() => {
            setWidth(percentage);
        }, 100);

        return () => clearTimeout(timer);
    }, [percentage]);

    return (
        <div className="skill-bar-container" data-aos="fade-up">
            <div className="skill-header">
                {Icon && <Icon className="skill-icon" />}
                <h4>{skill}</h4>
            </div>
            <div className="skill-bar-bg" ref={barRef}>
                <div
                    className="skill-bar-fill"
                    style={{ width: `${width}%` }}
                >
                    <div className="skill-bar-shine"></div>
                </div>
            </div>
        </div>
    );
};

export default SkillBar;
