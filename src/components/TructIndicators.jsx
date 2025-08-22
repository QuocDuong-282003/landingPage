


// import React, { useRef, useLayoutEffect } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import useScrollAnimate from '../hooks/useScrollAnimate';

// gsap.registerPlugin(ScrollTrigger);

// const TrustIndicators = () => {
//     const sectionRef = useRef(null);
//     useScrollAnimate(sectionRef);

//     const stats = [
//         { endValue: 1.5, unit: 'M+', label: 'Leased area (m²)' },
//         { endValue: 800, unit: 'K+', label: 'Sold area (m²)' },
//         { endValue: 2, unit: 'B+', label: 'Total transaction value', prefix: '$' },
//         { endValue: 500, unit: '+', label: 'Partnership Agreement' },
//     ];

//     useLayoutEffect(() => {
//         const ctx = gsap.context(() => {
//             gsap.utils.toArray('.stat-item h3').forEach((el, index) => {
//                 const statData = stats[index];
//                 const counter = { val: 0 };

//                 gsap.to(counter, {
//                     val: statData.endValue,
//                     duration: 2,
//                     ease: 'power2.out',
//                     scrollTrigger: {
//                         trigger: el,
//                         start: 'top 85%',
//                         toggleActions: 'play none none none',
//                         once: true,
//                     },
//                     onUpdate: () => {
//                         let displayText;
//                         if (statData.endValue.toString().includes('.')) {
//                             displayText = parseFloat(counter.val).toFixed(1).replace('.', ',');
//                         } else {
//                             displayText = Math.floor(counter.val);
//                         }
//                         el.textContent = `${statData.prefix || ''}${displayText}${statData.unit}`;
//                     },
//                 });
//             });
//         }, sectionRef);

//         return () => ctx.revert();
//     }, []);

//     return (
//         <section className="trust-indicators-section" ref={sectionRef}>
//             <div className="container">
//                 <div className="stats-grid">
//                     {stats.map((stat, index) => (
//                         <div key={index} className="stat-item">
//                             <h3>{`${stat.prefix || ''}0${stat.unit}`}</h3>

//                             <p>{stat.label}</p>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default TrustIndicators;


import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import useScrollAnimate from '../hooks/useScrollAnimate';

gsap.registerPlugin(ScrollTrigger);

const TrustIndicators = () => {
    const { t, i18n } = useTranslation();
    const sectionRef = useRef(null);
    useScrollAnimate(sectionRef);

    const statsData = [
        { endValue: 1.5, unit: 'M+' },
        { endValue: 800, unit: 'K+' },
        { endValue: 2, unit: 'B+', prefix: '$' },
        { endValue: 500, unit: '+' },
    ];

    const translatedLabels = t('trustIndicators', { returnObjects: true });

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.stat-item h3').forEach((el, index) => {
                const statData = statsData[index]; // Sử dụng mảng tĩnh statsData
                const counter = { val: 0 };

                gsap.to(counter, {
                    val: statData.endValue,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                        once: true,
                    },
                    onUpdate: () => {
                        let displayText;
                        if (statData.endValue.toString().includes('.')) {
                            displayText = parseFloat(counter.val).toFixed(1).replace('.', ',');
                        } else {
                            displayText = Math.floor(counter.val);
                        }
                        el.textContent = `${statData.prefix || ''}${displayText}${statData.unit}`;
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [i18n.language]); // Dependency array

    return (
        <section className="trust-indicators-section" ref={sectionRef}>
            <div className="container">
                <div className="stats-grid">
                    {statsData.map((stat, index) => (
                        <div key={index} className="stat-item">
                            <h3>{`${stat.prefix || ''}0${stat.unit}`}</h3>

                            <p>{translatedLabels[index].label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustIndicators;