
// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import SpotlightText from '../components/support/SpotlightText'; 
// // CSS Swiper
// import 'swiper/css';
// import "swiper/css/navigation";
// import "swiper/css/autoplay";

// import { Navigation, Autoplay } from "swiper/modules";
// import './Expert.css';

// import troyImage from '../assets/images/mr.-troy-griffiths(1).jpg';
// import giangImage from '../assets/images/Giang-Huynh-3.jpg';
// import aiImage from '../assets/images/Profile-Chi-Ai.jpg';
// import hangImage from '../assets/images/Hang-Do.png';

// const expertsData = [
//     { name: 'Troy Griffiths', title: 'DEPUTY MANAGING DIRECTOR', image: troyImage },
//     { name: 'Giang Huynh', title: 'RESEACH & S22M', image: giangImage },
//     { name: 'Ai Tran Minh', title: 'PROPERTY MANAGEMENT', image: aiImage },
//     { name: 'Hang Do', title: 'ADVISORY', image: hangImage },
//     { name: 'Troy Griffiths', title: 'DEPUTY MANAGING DIRECTOR', image: troyImage },
//     { name: 'Giang Huynh', title: 'RESEACH & S22M', image: giangImage },
// ];

// const Experts = () => {
//     return (
//         <section className="experts-section">
//             <div className="container">
//                 <SpotlightText tag="h2" className="section-title">Our Experts</SpotlightText>

//                 <div className="experts-slider-container">
//                     <Swiper
//                         modules={[Navigation, Autoplay]}
//                         navigation={{
//                             nextEl: '.swiper-button-next-custom',
//                             prevEl: '.swiper-button-prev-custom',
//                         }}
//                         autoplay={{
//                             delay: 2500,
//                             disableOnInteraction: false,
//                         }}
//                         spaceBetween={30}
//                         slidesPerView={1}
//                         loop={true}
//                         breakpoints={{
//                             640: { slidesPerView: 2, spaceBetween: 20 },
//                             768: { slidesPerView: 3, spaceBetween: 30 },
//                             1024: { slidesPerView: 4, spaceBetween: 40 }
//                         }}
//                         className="mySwiper">
//                         {expertsData.map((expert, index) => (
//                             <SwiperSlide key={index}>
//                                 <div className="expert-card">
//                                     <div className="expert-image-wrapper">
//                                         <img src={expert.image} alt={expert.name} className="expert-image" />
//                                     </div>
//                                     <div className="expert-info">

//                                         <p className="expert-title">{expert.title}</p>

//                                         <SpotlightText tag="h3" className="expert-name">{expert.name}</SpotlightText>
//                                     </div>
//                                 </div>
//                             </SwiperSlide>
//                         ))}
//                     </Swiper>

//                     <div className="swiper-button-prev-custom"></div>
//                     <div className="swiper-button-next-custom"></div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Experts;
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTranslation } from 'react-i18next';
import SpotlightText from '../components/support/SpotlightText';
// CSS Swiper
import 'swiper/css';
import "swiper/css/navigation";
import "swiper/css/autoplay";

import { Navigation, Autoplay } from "swiper/modules";
import './Expert.css';

import troyImage from '../assets/images/mr.-troy-griffiths.jpg';
import giangImage from '../assets/images/Giang-Huynh-3.jpg';
import aiImage from '../assets/images/Profile-Chi-Ai.jpg';
import hangImage from '../assets/images/Hang-Do.png';

const staticExpertsData = [
    { name: 'Troy Griffiths', image: troyImage, },
    { name: 'Giang Huynh', image: giangImage, customClass: 'align-slightly-huynh' },
    { name: 'Ai Tran Minh', image: aiImage, customClass: 'align-slightly-left' },
    { name: 'Hang Do', image: hangImage, customClass: 'align-slightly-hang' },
    { name: 'Troy Griffiths', image: troyImage, },
    { name: 'Giang Huynh', image: giangImage, },
];

const Experts = () => {
    const { t } = useTranslation();

    const translatedExperts = t('experts.items', { returnObjects: true });

    return (
        <section className="experts-section">
            <div className="container">
                <SpotlightText tag="h2" className="section-title">{t('experts.title')}</SpotlightText>

                <div className="experts-slider-container">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            nextEl: '.swiper-button-next-custom',
                            prevEl: '.swiper-button-prev-custom',
                        }}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: true,
                        }}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={true}
                        breakpoints={{
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 30 },
                            1024: { slidesPerView: 4, spaceBetween: 40 }
                        }}
                        className="mySwiper">

                        {staticExpertsData.map((expert, index) => (
                            <SwiperSlide key={index}>
                                <div className="expert-card">
                                    <div className="expert-image-wrapper">
                                        {/* <img src={expert.image} alt={expert.name} className="expert-image" /> */}
                                        <div
                                            className={`expert-image ${expert.customClass || ''}`}
                                            style={{ backgroundImage: `url(${expert.image})` }}
                                            role="img"
                                            aria-label={expert.name}
                                        ></div>
                                    </div>
                                    <div className="expert-info">
                                        <p className="expert-title">{translatedExperts[index].title}</p>

                                        <SpotlightText tag="h3" className="expert-name">{expert.name}</SpotlightText>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="swiper-button-prev-custom"></div>
                    <div className="swiper-button-next-custom"></div>
                </div>
            </div>
        </section>
    );
};

export default Experts;