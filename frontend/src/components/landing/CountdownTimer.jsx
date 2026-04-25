import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountdownTimer = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = +new Date(targetDate) - +new Date();
            let timeLeft = {};

            if (difference > 0) {
                timeLeft = {
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                };
            } else {
                timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
            }
            return timeLeft;
        };

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    const TimeUnit = ({ value, label }) => (
        <div className="flex flex-col items-center">
            <div className="relative bg-navy w-10 h-10 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-lg font-black text-white tracking-tighter">
                    {String(value).padStart(2, '0')}
                </span>
            </div>
            <span className="text-[7px] font-black text-navy/40 uppercase tracking-widest mt-1">
                {label}
            </span>
        </div>
    );

    return (
        <div className="flex items-center gap-2">
            <TimeUnit value={timeLeft.days} label="Days" />
            <div className="text-navy/10 font-black text-sm mb-3">:</div>
            <TimeUnit value={timeLeft.hours} label="Hrs" />
            <div className="text-navy/10 font-black text-sm mb-3">:</div>
            <TimeUnit value={timeLeft.minutes} label="Min" />
            <div className="text-navy/10 font-black text-sm mb-3">:</div>
            <TimeUnit value={timeLeft.seconds} label="Sec" />
        </div>
    );
};

export default CountdownTimer;
