import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Komponen animasi judul muncul per kata saat discroll menggunakan GSAP + ScrollTrigger,
 * menjaga teks aksesibel untuk pembaca layar dan menghormati prefers-reduced-motion.
 */
export default function ScrollRevealWords({
    text = '',
    className = '',
    delay = 0,
    stagger = 0.065,
    duration = 0.55,
    y = 20,
    triggerStart = 'top 92%',
}) {
    const containerRef = useRef(null);
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || words.length === 0) return;

        const wordEls = container.querySelectorAll('[data-scroll-word]');
        if (wordEls.length === 0) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced) {
            gsap.set(wordEls, { opacity: 1, y: 0 });
            return;
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(
                wordEls,
                { opacity: 0, y },
                {
                    opacity: 1,
                    y: 0,
                    duration,
                    delay,
                    stagger,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: container,
                        start: triggerStart,
                        once: true,
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [text, delay, stagger, duration, y, triggerStart, words.length]);

    return (
        <span ref={containerRef} className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true" className="inline">
                {words.map((word, index) => (
                    <React.Fragment key={`${index}-${word}`}>
                        <span data-scroll-word className="inline-block">
                            {word}
                        </span>
                        {index < words.length - 1 ? ' ' : null}
                    </React.Fragment>
                ))}
            </span>
        </span>
    );
}
