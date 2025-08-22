


// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import './Services.css';
// import { useTranslation } from 'react-i18next';

// import SpotlightText from '../components/support/SpotlightText';

// const IconValuation = () => (
//     <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <rect width="64" height="64" rx="12" fill="url(#grad_valuation)" />
//         <rect x="23" y="32" width="6" height="10" rx="2" fill="#A7F3D0" />
//         <rect x="30" y="28" width="6" height="14" rx="2" fill="#FDA4AF" />
//         <rect x="37" y="22" width="6" height="20" rx="2" fill="#93C5FD" />
//         <defs>
//             <linearGradient id="grad_valuation" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
//                 <stop stopColor="#F9FAFB" />
//                 <stop offset="1" stopColor="#F3F4F6" />
//             </linearGradient>
//         </defs>
//     </svg>
// );

// const IconReport = () => (
//     <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <rect width="64" height="64" rx="12" fill="url(#grad_report)" />
//         <rect x="22" y="22" width="20" height="24" rx="3" fill="white" fillOpacity="0.7" />
//         <rect x="26" y="28" width="12" height="2" rx="1" fill="#A78BFA" />
//         <rect x="26" y="33" width="12" height="2" rx="1" fill="#A78BFA" />
//         <rect x="26" y="38" width="8" height="2" rx="1" fill="#A78BFA" />
//         <defs>
//             <linearGradient id="grad_report" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
//                 <stop stopColor="#EDE9FE" />
//                 <stop offset="1" stopColor="#E0E7FF" />
//             </linearGradient>
//         </defs>
//     </svg>
// );

// const IconResearch = () => (
//     <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <rect width="64" height="64" rx="12" fill="url(#grad_research)" />
//         <path d="M22 40L30 32L38 36L46 28" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
//         <defs>
//             <linearGradient id="grad_research" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
//                 <stop stopColor="#F9FAFB" />
//                 <stop offset="1" stopColor="#F3F4F6" />
//             </linearGradient>
//         </defs>
//     </svg>
// );


// const servicesData = [
//     {
//         icon: <IconValuation />,
//         title: 'Asset valuation',
//         description: 'Providing accurate and reliable valuation services for all types of industrial assets.',
//     },
//     {
//         icon: <IconReport />,
//         title: 'Appraisal report',
//         description: 'Conduct detailed due diligence reports to help clients make safe investment decisions.',
//     },
//     {
//         icon: <IconResearch />,
//         title: 'Market research',
//         description: 'In-depth analysis of market trends, providing a comprehensive and strategic view.',
//     },
// ];

// // --- 3. CÁC HIỆU ỨNG VÀ COMPONENT KHÁC GIỮ NGUYÊN ---
// const dropBounceVariants = {
//     hidden: { opacity: 0, y: -100 },
//     visible: (i) => ({
//         opacity: 1, y: 0,
//         transition: { delay: i * 0.1, type: "spring", stiffness: 100, damping: 3, bounce: 0.7 }
//     })
// };

// const ServiceCard = ({ service, index }) => {
//     const ref = useRef(null);
//     const inView = useInView(ref, { amount: 0.2, once: false });

//     return (
//         <motion.div
//             ref={ref}
//             className="service-card"
//             custom={index}
//             variants={dropBounceVariants}
//             initial="hidden"
//             animate={inView ? "visible" : "hidden"}
//             whileHover={{ scale: 1.1, boxShadow: "0px 12px 24px rgba(0,0,0,0.15)", transition: { duration: 0.3 } }}
//         >
//             <div className="service-icon">
//                 {service.icon}
//             </div>

//             <SpotlightText tag="h3">{service.title}</SpotlightText>
//             <p>{service.description}</p>
//         </motion.div>
//     );
// };

// const Services = () => {
//     return (
//         <section className="services-section" id="services">
//             <div className="container">
//                 <motion.h2
//                     className="section-title-content"
//                     initial={{ opacity: 0, y: -50 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: false }}
//                     transition={{ type: "spring", stiffness: 100, damping: 12 }}
//                 >
//                     <SpotlightText tag="span">Comprehensive Consulting Services</SpotlightText>
//                 </motion.h2>

//                 <div className="services-grid">
//                     {servicesData.map((service, index) => (
//                         <ServiceCard key={index} service={service} index={index} />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Services;


import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './Services.css';
import SpotlightText from '../components/support/SpotlightText';

const IconValuation = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="12" fill="url(#grad_valuation)" /><rect x="23" y="32" width="6" height="10" rx="2" fill="#A7F3D0" /><rect x="30" y="28" width="6" height="14" rx="2" fill="#FDA4AF" /><rect x="37" y="22" width="6" height="20" rx="2" fill="#93C5FD" /><defs><linearGradient id="grad_valuation" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#F9FAFB" /><stop offset="1" stopColor="#F3F4F6" /></linearGradient></defs></svg>);
const IconReport = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="12" fill="url(#grad_report)" /><rect x="22" y="22" width="20" height="24" rx="3" fill="white" fillOpacity="0.7" /><rect x="26" y="28" width="12" height="2" rx="1" fill="#A78BFA" /><rect x="26" y="33" width="12" height="2" rx="1" fill="#A78BFA" /><rect x="26" y="38" width="8" height="2" rx="1" fill="#A78BFA" /><defs><linearGradient id="grad_report" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#EDE9FE" /><stop offset="1" stopColor="#E0E7FF" /></linearGradient></defs></svg>);
const IconResearch = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="12" fill="url(#grad_research)" /><path d="M22 40L30 32L38 36L46 28" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><defs><linearGradient id="grad_research" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#F9FAFB" /><stop offset="1" stopColor="#F3F4F6" /></linearGradient></defs></svg>);

const dropBounceVariants = {
    hidden: { opacity: 0, y: -100 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, type: "spring", stiffness: 100, damping: 3, bounce: 0.7 } })
};

const ServiceCard = ({ service, index }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { amount: 0.2, once: false });

    return (
        <motion.div ref={ref} className="service-card" custom={index} variants={dropBounceVariants} initial="hidden" animate={inView ? "visible" : "hidden"} whileHover={{ scale: 1.1, boxShadow: "0px 12px 24px rgba(0,0,0,0.15)", transition: { duration: 0.3 } }}>
            <div className="service-icon">{service.icon}</div>
            <SpotlightText tag="h3">{service.title}</SpotlightText>
            <p>{service.description}</p>
        </motion.div>
    );
};

const Services = () => {

    const { t } = useTranslation();

    const servicesData = [
        { icon: <IconValuation />, title: t('services.items.0.title'), description: t('services.items.0.description') },
        { icon: <IconReport />, title: t('services.items.1.title'), description: t('services.items.1.description') },
        { icon: <IconResearch />, title: t('services.items.2.title'), description: t('services.items.2.description') },
    ];

    return (
        <section className="services-section" id="services">
            <div className="container">
                <motion.h2 className="section-title-content" initial={{ opacity: 0, y: -50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ type: "spring", stiffness: 100, damping: 12 }}>
                    <SpotlightText tag="span">{t('services.title')}</SpotlightText>
                </motion.h2>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Services;