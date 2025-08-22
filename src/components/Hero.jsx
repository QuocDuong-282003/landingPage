
// import React, { useEffect, useRef } from 'react';
// import './Hero.css';
// import { gsap } from 'gsap';
// import SpotlightText from '../components/support/SpotlightText';
// import { useTranslation } from 'react-i18next';

// const Hero = () => {
//     const { t } = useTranslation();
//     const heroRef = useRef(null);

//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             gsap.fromTo(
//                 '.hero-title .spotlight-word',
//                 {
//                     y: 50,
//                     opacity: 0,
//                     rotationX: -90,
//                 },
//                 {
//                     y: 0,
//                     opacity: 1,
//                     rotationX: 0,
//                     ease: 'power3.out',
//                     duration: 1,
//                     stagger: 0.05
//                 }
//             );

//             // Animate subtitle 
//             gsap.fromTo(
//                 '.hero-subtitle',
//                 {
//                     y: 30,
//                     opacity: 0,
//                 },
//                 {
//                     y: 0,
//                     opacity: 1,
//                     ease: 'power3.out',
//                     duration: 0.8,
//                     delay: 0.4
//                 }
//             );

//         }, heroRef);

//         return () => ctx.revert();
//     }, []);

//     return (
//         <section className="hero-section" id="hero" ref={heroRef}>
//             <div className="hero-overlay"></div>
//             <div className="container">
//                 <SpotlightText tag="h1" className="hero-title">
//                     {t('hero.title')}                </SpotlightText>

//                 <p className="hero-subtitle">
//                     From Valuation, Investment, Lease/Purchase To Market Research All In One.
//                 </p>

//                 <a href="#contact" className="cta-button">
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                     Get Consultation Now
//                 </a>
//             </div>
//         </section>
//     );
// };

// export default Hero;

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useTranslation } from 'react-i18next';
import SpotlightText from '../components/support/SpotlightText';
import './Hero.css';

const Hero = () => {
    const { t, i18n } = useTranslation();
    const heroRef = useRef(null);


    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.hero-title .spotlight-word',
                { y: 50, opacity: 0, rotationX: -90 },
                { y: 0, opacity: 1, rotationX: 0, ease: 'power3.out', duration: 1, stagger: 0.05, overwrite: true } // Thêm overwrite: true
            );
            gsap.fromTo(
                '.hero-subtitle',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, ease: 'power3.out', duration: 0.8, delay: 0.4, overwrite: true }
            );
        }, heroRef);
        return () => ctx.revert();
    }, [i18n.language]);

    return (
        <section className="hero-section" id="hero" ref={heroRef}>
            <div className="hero-overlay"></div>
            <div className="container">

                <SpotlightText tag="h1" className="hero-title">
                    {t('hero.title')}
                </SpotlightText>

                <p className="hero-subtitle">
                    {t('hero.subtitle')}
                </p>

                <a href="#contact" className="cta-button">
                    <span></span><span></span><span></span><span></span>
                    {t('hero.ctaButton')}
                </a>
            </div>
        </section>
    );
};

export default Hero;