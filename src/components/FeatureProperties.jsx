// FeatureProperties.jsx
// import React, { useLayoutEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// import './FeaturedProperties.css';

// gsap.registerPlugin(ScrollTrigger);
// import ConDao from '../assets/images/2022-07-09.jpg';
// import Halong from '../assets/images/pc04-birdview-final(2).jpg';
// import DanCu from '../assets/images/bird-view(2).jpg';
// import KienTruc from '../assets/images/phoenix-legend-ha-long(2).jpg';

// const servicesData = [
//     {
//         num: '(01)',
//         title: 'Six Senses Con Dao',
//         items: [
//             'Modern townhouse design',
//             'Central location for convenient travel',
//             'Green space and full amenities',
//             'Sustainable added value',
//             'Clear legal, separate pink book',
//         ],
//         image: ConDao
//         ,
//     },
//     {
//         num: '(02)',
//         title: 'ICON 40 Ha Long',
//         items: [
//             'View of the sea and Tuan Chau island',
//             'Modern, luxurious architectural design',
//             'High-class amenities of 5-star resort standard',
//             'Living space in harmony with nature',
//             'Prime location in the center of Ha Long',
//         ],

//         image: Halong,

//     },
//     {
//         num: '(03)',
//         title: 'Ha Long Residential Area',
//         items: [
//             ' InterContinental brand',
//             'Prime location on Ha Long Bay',
//             'International standard management and utility services',
//             'Luxurious, modern design with sea view',
//             'Private, classy living space',
//         ],

//         image:
//             DanCu,
//     },
//     {
//         num: '(04)',
//         title: 'Asian-European Architecture',
//         items: [
//             'Private hilltop location west of Bai Chay bridge',
//             'Panoramic view of Ha Long Bay and city',
//             'Unique architecture in Asian - European style',
//             'Luxurious and diverse internal facilities',
//             'Living space in harmony with nature',
//         ],


//         image:
//             KienTruc,
//     },
// ];

// const FeatureProperties = () => {
//     const componentRef = useRef(null);

//     // useLayoutEffect(() => {
//     //     const ctx = gsap.context(() => {
//     //         const rows = gsap.utils.toArray('.pro-service-row');

//     //         rows.forEach((row) => {
//     //             //: ANIMATION CHO TEXT VÀ ĐƯỜNG KẺ (chạy 1 lần) ---
//     //             const line = row.querySelector('.line-anim');
//     //             const textElements = row.querySelectorAll(
//     //                 '.pro-service-number, .pro-service-title-group h3, .pro-service-title-group li'
//     //             );

//     //             // Trạng thái ban đầu
//     //             gsap.set(line, { scaleX: 0 });
//     //             gsap.set(textElements, { opacity: 0, y: 30 });

//     //             // Animation
//     //             ScrollTrigger.create({
//     //                 trigger: row,
//     //                 start: 'top 50%',
//     //                 onEnter: () => {
//     //                     const tl = gsap.timeline();
//     //                     tl.to(line, { scaleX: 1, duration: 1, ease: 'power3.out' })
//     //                         .to(
//     //                             textElements,
//     //                             {
//     //                                 opacity: 1,
//     //                                 y: 0,
//     //                                 duration: 1,
//     //                                 stagger: 0.05,
//     //                                 ease: 'power3.out',
//     //                             },
//     //                             '-=0.8'
//     //                         );
//     //                 },
//     //                 once: true,
//     //             });

//     //             //  ANIMATION PARALLAX CHO ẢNH ---
//     //             const image = row.querySelector('.pro-service-right img');

//     //             gsap.set(image, { xPercent: 30 });

//     //             gsap.to(image, {
//     //                 xPercent: -20,
//     //                 ease: 'none',
//     //                 scrollTrigger: {
//     //                     trigger: row,
//     //                     start: 'top bottom',
//     //                     end: 'bottom top',
//     //                     scrub: 1,
//     //                 },
//     //             });
//     //         });
//     //     }, componentRef);

//     //     return () => ctx.revert();
//     // }, []);
//     // FeatureProperties.jsx

//     useLayoutEffect(() => {
//         const ctx = gsap.context(() => {
//             ScrollTrigger.matchMedia({
//                 // Áp dụng cho màn hình lớn (desktop)
//                 "(min-width: 993px)": function () {
//                     const rows = gsap.utils.toArray('.pro-service-row');

//                     rows.forEach((row) => {
//                         const line = row.querySelector('.line-anim');
//                         const textElements = row.querySelectorAll('.pro-service-number, .pro-service-title-group h3, .pro-service-title-group li');
//                         gsap.set(line, { scaleX: 0 });
//                         gsap.set(textElements, { opacity: 0, y: 30 });
//                         ScrollTrigger.create({
//                             trigger: row,
//                             start: 'top 50%',
//                             onEnter: () => {
//                                 const tl = gsap.timeline();
//                                 tl.to(line, { scaleX: 1, duration: 1, ease: 'power3.out' })
//                                     .to(textElements, { opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power3.out' }, '-=0.8');
//                             },
//                             once: true,
//                         });

//                         // Animation Parallax cho ảnh trên Desktop
//                         const image = row.querySelector('.pro-service-right img');
//                         gsap.set(image, { xPercent: 30 });
//                         gsap.to(image, {
//                             xPercent: -20,
//                             ease: 'none',
//                             scrollTrigger: {
//                                 trigger: row,
//                                 start: 'top bottom',
//                                 end: 'bottom top',
//                                 scrub: 1,
//                             },
//                         });
//                     });
//                 },

//                 // Áp dụng cho màn hình nhỏ (tablet và mobile)
//                 "(max-width: 992px)": function () {
//                     const rows = gsap.utils.toArray('.pro-service-row');

//                     rows.forEach((row) => {
//                         // GIỮ LẠI animation cho text và line
//                         const line = row.querySelector('.line-anim');
//                         const textElements = row.querySelectorAll('.pro-service-number, .pro-service-title-group h3, .pro-service-title-group li');
//                         gsap.set(line, { scaleX: 0 });
//                         gsap.set(textElements, { opacity: 0, y: 30 });
//                         ScrollTrigger.create({
//                             trigger: row,
//                             start: 'top 80%', // Bắt đầu animation sớm hơn trên mobile
//                             onEnter: () => {
//                                 const tl = gsap.timeline();
//                                 tl.to(line, { scaleX: 1, duration: 1, ease: 'power3.out' })
//                                     .to(textElements, { opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power3.out' }, '-=0.8');
//                             },
//                             once: true,
//                         });

//                         const image = row.querySelector('.pro-service-right img');
//                         gsap.set(image, { xPercent: 10 }); // Giảm độ dịch chuyển ban đầu
//                         gsap.to(image, {
//                             xPercent: -10, // Giảm độ dịch chuyển cuối cùng
//                             ease: 'none',
//                             scrollTrigger: {
//                                 trigger: row,
//                                 start: 'top bottom',
//                                 end: 'bottom top',
//                                 scrub: 1.5, // Tăng scrub để animation mượt hơn một chút
//                             },
//                         });
//                     });
//                 }
//             });
//         }, componentRef);

//         return () => ctx.revert();
//     }, []);
//     return (
//         <section className="pro-services-section" ref={componentRef}>
//             <div className="container">
//                 <h2 className="section-title" style={{ marginBottom: '60px' }}>
//                     Featured Real Estate
//                 </h2>

//                 {servicesData.map((service, index) => (
//                     <div key={index} className="pro-service-row">
//                         <div className="line-anim"></div>

//                         <div className="pro-service-left">
//                             <div className="pro-service-number">{service.num}</div>
//                             <div className="pro-service-title-group">
//                                 <h3>{service.title}</h3>
//                                 <ul>
//                                     {service.items.map((item, i) => (
//                                         <li key={i}>{item}</li>
//                                     ))}
//                                 </ul>
//                             </div>
//                         </div>

//                         <div className="pro-service-right">
//                             <div className="pro-service-image-wrapper">
//                                 <img src={service.image} alt={service.title} />
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default FeatureProperties;

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import SpotlightText from '../components/support/SpotlightText';
import './FeaturedProperties.css';

gsap.registerPlugin(ScrollTrigger);
import ConDao from '../assets/images/Six-Senses-Con-Dao_020.jpg';
import Halong from '../assets/images/pc04-birdview-final.jpg';
import DanCu from '../assets/images/Pc01_Birdview_v3.jpg';
import KienTruc from '../assets/images/bird-view.jpg';

const staticServicesData = [
    { num: '(01)', image: ConDao },
    { num: '(02)', image: Halong },
    { num: '(03)', image: DanCu },
    { num: '(04)', image: KienTruc },
];

const FeatureProperties = () => {
    const { t, i18n } = useTranslation();
    const componentRef = useRef(null);
    const translatedProjects = t('featuredProperties.projects', { returnObjects: true });

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.matchMedia({
                "(min-width: 993px)": function () {
                    const rows = gsap.utils.toArray('.pro-service-row');
                    rows.forEach((row) => {
                        const line = row.querySelector('.line-anim');
                        const textElements = row.querySelectorAll('.pro-service-number, .pro-service-title-group h3, .pro-service-title-group li');
                        gsap.set(line, { scaleX: 0 });
                        gsap.set(textElements, { opacity: 0, y: 30 });
                        ScrollTrigger.create({
                            trigger: row,
                            start: 'top 50%',
                            onEnter: () => {
                                const tl = gsap.timeline();
                                tl.to(line, { scaleX: 1, duration: 1, ease: 'power3.out' })
                                    .to(textElements, { opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power3.out' }, '-=0.8');
                            },
                            once: true,
                        });
                        const image = row.querySelector('.pro-service-right img');
                        gsap.set(image, { xPercent: 30 });
                        gsap.to(image, {
                            xPercent: -20,
                            ease: 'none',
                            scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 1 },
                        });
                    });
                },
                "(max-width: 992px)": function () {
                    const rows = gsap.utils.toArray('.pro-service-row');
                    rows.forEach((row) => {
                        const line = row.querySelector('.line-anim');
                        const textElements = row.querySelectorAll('.pro-service-number, .pro-service-title-group h3, .pro-service-title-group li');
                        gsap.set(line, { scaleX: 0 });
                        gsap.set(textElements, { opacity: 0, y: 30 });
                        ScrollTrigger.create({
                            trigger: row,
                            start: 'top 80%',
                            onEnter: () => {
                                const tl = gsap.timeline();
                                tl.to(line, { scaleX: 1, duration: 1, ease: 'power3.out' })
                                    .to(textElements, { opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power3.out' }, '-=0.8');
                            },
                            once: true,
                        });
                        const image = row.querySelector('.pro-service-right img');
                        gsap.set(image, { xPercent: 10 });
                        gsap.to(image, {
                            xPercent: -10,
                            ease: 'none',
                            scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
                        });
                    });
                }
            });
        }, componentRef);
        return () => ctx.revert();
    }, [i18n.language]);

    return (
        <section className="pro-services-section" id="FeaturedProperties" ref={componentRef}>
            <div className="container">
                <SpotlightText tag="h2" className="section-title" style={{ marginBottom: '60px' }}>
                    {t('featuredProperties.title')}
                </SpotlightText>

                {staticServicesData.map((service, index) => (
                    <div key={index} className="pro-service-row">
                        <div className="line-anim"></div>
                        <div className="pro-service-left">
                            <div className="pro-service-number">
                                {service.num}
                            </div>
                            <div className="pro-service-title-group">
                                <SpotlightText tag="h3">{translatedProjects[index].title}</SpotlightText>
                                <ul>
                                    {/* NOTE: SỬA LỖI Ở ĐÂY */}
                                    {/* Thay `service.items` thành `translatedProjects[index].items` */}
                                    {translatedProjects[index].items.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="pro-service-right">
                            <div className="pro-service-image-wrapper">
                                <img src={service.image} alt={translatedProjects[index].title} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default FeatureProperties;