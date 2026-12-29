import React, { createContext, useContext, useEffect, useRef, useCallback, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext(null);

/**
 * Mengelola smooth scroll Lenis yang tersinkronisasi dengan GSAP ScrollTrigger,
 * mendukung preferensi prefers-reduced-motion serta penguncian scroll saat modal terbuka.
 */
export function SmoothScrollProvider({ children }) {
    const lenisRef = useRef(null);
    const [paused, setPaused] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handleChange = (event) => {
            setPrefersReducedMotion(event.matches);
        };
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        if (prefersReducedMotion) {
            if (lenisRef.current) {
                lenisRef.current.destroy();
                lenisRef.current = null;
            }
            return;
        }

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.95,
            touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;
        lenis.on('scroll', ScrollTrigger.update);

        const updateLenis = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(updateLenis);
            lenis.off('scroll', ScrollTrigger.update);
            lenis.destroy();
            if (lenisRef.current === lenis) {
                lenisRef.current = null;
            }
        };
    }, [prefersReducedMotion]);

    // Kunci scroll latar belakang saat modal/drawer aktif
    useEffect(() => {
        const lenis = lenisRef.current;
        if (!lenis) return;
        if (paused) {
            lenis.stop();
        } else {
            lenis.start();
            requestAnimationFrame(() => ScrollTrigger.refresh());
        }
    }, [paused]);

    const scrollToTarget = useCallback(
        (target, options = {}) => {
            const { offset = 0, duration = 1.1 } = options;
            const lenis = lenisRef.current;

            if (lenis && !prefersReducedMotion) {
                lenis.scrollTo(target, { offset, duration });
                return;
            }

            if (typeof target === 'number') {
                window.scrollTo({
                    top: Math.max(0, target + offset),
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                });
                return;
            }

            const el = typeof target === 'string' ? document.querySelector(target) : target;
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY + offset;
                window.scrollTo({
                    top: Math.max(0, top),
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                });
            }
        },
        [prefersReducedMotion]
    );

    const scrollToTop = useCallback(() => {
        scrollToTarget(0);
    }, [scrollToTarget]);

    const refreshScrollTriggers = useCallback(() => {
        requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
    }, []);

    return (
        <SmoothScrollContext.Provider
            value={{
                scrollToTarget,
                scrollToTop,
                refreshScrollTriggers,
                setScrollPaused: setPaused,
                prefersReducedMotion,
            }}
        >
            {children}
        </SmoothScrollContext.Provider>
    );
}

/**
 * Hook untuk mengakses fungsi smooth scroll Lenis dan sinkronisasi ScrollTrigger.
 */
export function useSmoothScroll() {
    const context = useContext(SmoothScrollContext);
    if (!context) {
        return {
            scrollToTarget: (target, options = {}) => {
                if (typeof target === 'number') {
                    window.scrollTo({ top: target, behavior: 'smooth' });
                    return;
                }
                const el = typeof target === 'string' ? document.querySelector(target) : target;
                if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY + (options.offset || 0);
                    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
                }
            },
            scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
            refreshScrollTriggers: () => ScrollTrigger.refresh(),
            setScrollPaused: () => {},
            prefersReducedMotion: false,
        };
    }
    return context;
}
