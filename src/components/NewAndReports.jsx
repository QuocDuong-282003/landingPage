// import React, { useRef, useLayoutEffect } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// gsap.registerPlugin(ScrollTrigger);
// import HN from '../assets/images/hanoi-residential.jpg';
// import HCM from '../assets/images/hochiminh-residential1.jpg';
// import DN from '../assets/images/resiDN-the-6nature.jpg';
// import Other from '../assets/images/other.jpg';
// import International from '../assets/images/brent-cross-town-hero-image(3).jpg';

// const newsData = [
//     {
//         type: 'Report',
//         title: 'Industrial Insider 9M/2024: New Wave',
//         date: 'October 25, 2024',
//         image: HN,
//     },
//     {
//         type: 'News',
//         title: 'Top 5 Benefits of Cross-docking',
//         date: 'August 11, 2025',
//         image: HCM,
//     },
//     {
//         type: 'Market',
//         title: 'Industrial Hotspot: Exploring Hai Phong  Potential',
//         date: 'July 16, 2025',
//         image: DN,
//     },
//     {
//         type: 'International',
//         title: 'World Hotspots: Exploring International Potential',
//         date: 'July 16, 2025',
//         image: International,
//     },
//     {
//         type: 'New Market',
//         title: 'Industrial Hotspots: Exploring Other Potentials',
//         date: 'July 16, 2025',
//         image: Other,
//     }
// ];

// const NewsAndReports = () => {
//     const sectionRef = useRef(null);

//     useLayoutEffect(() => {

//         const sectionElement = sectionRef.current;


//         const ctx = gsap.context(() => {
//             gsap.from(sectionElement, {
//                 x: '10%',
//                 opacity: 0,
//                 duration: 1.2,
//                 ease: 'power3.out',
//                 scrollTrigger: {
//                     trigger: sectionElement,
//                     start: 'top 85%',
//                     toggleActions: 'play none none none',
//                 }
//             });
//         }, sectionRef);


//         return () => ctx.revert();
//     }, []);

//     return (
//         <section className="news-section" id="news" ref={sectionRef}>
//             <div className="container">
//                 <h2 className="section-title">Latest News & Reports</h2>
//                 <div className="news-grid">
//                     {newsData.map((item, index) => (
//                         <div key={index} className="news-card">
//                             <img src={item.image} alt={item.title} />
//                             <div className="news-content">
//                                 <span className="news-type">{item.type}</span>
//                                 <h4>{item.title}</h4>
//                                 <p className="news-date">{item.date}</p>
//                                 <a href="#" className="read-more">Read more &rarr;</a>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default NewsAndReports;




// import React, { useRef, useLayoutEffect } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import SpotlightText from '../components/support/SpotlightText';

// gsap.registerPlugin(ScrollTrigger);
// import HN from '../assets/images/congnghe.jpg';
// import HCM from '../assets/images/9-1.jpg';
// import DN from '../assets/images/1-4027.jpg';
// import Other from '../assets/images/3-enternews-1699952809.jpg';
// import International from '../assets/images/brent-cross-town-hero-image(3).jpg';

// const newsData = [
//     { type: 'Report', title: 'Industrial Insider 9M/2024: New Wave', date: 'October 25, 2024', image: HN, },
//     { type: 'News', title: 'Top 5 Benefits of Cross-docking', date: 'August 11, 2025', image: HCM, },
//     { type: 'Market', title: 'Industrial Hotspot: Exploring Hai Phong  Potential', date: 'July 16, 2025', image: DN, },
//     { type: 'International', title: 'World Hotspots: Exploring International Potential', date: 'July 16, 2025', image: International, },
//     { type: 'New Market', title: 'Industrial Hotspots: Exploring Other Potentials', date: 'July 16, 2025', image: Other, }
// ];

// const NewsAndReports = () => {
//     const sectionRef = useRef(null);

//     useLayoutEffect(() => {
//         const sectionElement = sectionRef.current;
//         const ctx = gsap.context(() => {
//             gsap.from(sectionElement, {
//                 x: '10%',
//                 opacity: 0,
//                 duration: 1.2,
//                 ease: 'power3.out',
//                 scrollTrigger: {
//                     trigger: sectionElement,
//                     start: 'top 85%',
//                     toggleActions: 'play none none none',
//                 }
//             });
//         }, sectionRef);
//         return () => ctx.revert();
//     }, []);

//     return (
//         <section className="news-section" id="news" ref={sectionRef}>
//             <div className="container">
//                 <SpotlightText tag="h2" className="section-title">Latest News & Reports</SpotlightText>

//                 <div className="news-grid">
//                     {newsData.map((item, index) => (
//                         <div key={index} className="news-card">
//                             <img src={item.image} alt={item.title} />
//                             <div className="news-content">

//                                 <span className="news-type">{item.type}</span>

//                                 <SpotlightText tag="h4">{item.title}</SpotlightText>

//                                 <p className="news-date">{item.date}</p>

//                                 <a href="#" className="read-more">
//                                     Read more &rarr;
//                                 </a>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default NewsAndReports;


// NewsAndReports.jsx (Hoàn chỉnh)
import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import SpotlightText from '../components/support/SpotlightText';

gsap.registerPlugin(ScrollTrigger);
import HN from '../assets/images/congnghe.jpg';
import HCM from '../assets/images/9-1.jpg';
import DN from '../assets/images/1-4027.jpg';
import Other from '../assets/images/3-enternews-1699952809.jpg';
import International from '../assets/images/brent-cross-town-hero-image(3).jpg';

// NOTE 1: Tách dữ liệu tĩnh (hình ảnh) ra một mảng riêng.
const staticNewsData = [
    { image: HN },
    { image: HCM },
    { image: DN },
    { image: International },
    { image: Other }
];

const NewsAndReports = () => {
    // NOTE 2: Khởi tạo hook `t` và `i18n`
    const { t, i18n } = useTranslation();
    const sectionRef = useRef(null);

    // NOTE 3: Lấy mảng dữ liệu đã được dịch từ file i18n.js
    const translatedNews = t('newsAndReports.items', { returnObjects: true });

    // NOTE 4: Thêm i18n.language vào dependency array để animation chạy lại khi đổi ngôn ngữ.
    useLayoutEffect(() => {
        const sectionElement = sectionRef.current;
        const ctx = gsap.context(() => {
            gsap.from(sectionElement, {
                x: '10%',
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionElement,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                }
            });
        }, sectionRef);
        return () => ctx.revert();
    }, [i18n.language]);

    return (
        <section className="news-section" id="news" ref={sectionRef}>
            <div className="container">
                <SpotlightText tag="h2" className="section-title">{t('newsAndReports.title')}</SpotlightText>

                <div className="news-grid">
                    {/* NOTE 5: Lặp qua mảng dữ liệu tĩnh `staticNewsData` */}
                    {staticNewsData.map((item, index) => (
                        <div key={index} className="news-card">
                            {/* Lấy ảnh từ mảng tĩnh và alt text từ mảng dịch */}
                            <img src={item.image} alt={translatedNews[index].title} />
                            <div className="news-content">
                                {/* Lấy toàn bộ nội dung text từ mảng dịch `translatedNews` */}
                                <span className="news-type">{translatedNews[index].type}</span>
                                <SpotlightText tag="h4">{translatedNews[index].title}</SpotlightText>
                                <p className="news-date">{translatedNews[index].date}</p>
                                <a href="#" className="read-more">
                                    {t('newsAndReports.readMore')}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default NewsAndReports;