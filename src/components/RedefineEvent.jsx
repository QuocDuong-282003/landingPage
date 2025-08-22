// import React, { useRef, useEffect, useState } from 'react';
// import './RedefineEvent.css';
// import SpotlightText from '../components/support/SpotlightText';
// import logoAttend from '../assets/images/home-2008-4-500.jpg';
// import AgendaModal from '../components/modal/AgendaModal';
// import { useTranslation } from 'react-i18next';

// const useScrollAnimation = (ref) => {
//     useEffect(() => {
//         const observer = new IntersectionObserver((entries) => {
//             entries.forEach((entry) => {
//                 if (entry.isIntersecting) {
//                     entry.target.classList.add('is-visible');
//                     observer.unobserve(entry.target);
//                 }
//             });
//         }, { threshold: 0.1 });
//         const currentRef = ref.current;
//         if (currentRef) { observer.observe(currentRef); }
//         return () => { if (currentRef) { observer.unobserve(currentRef); } };
//     }, [ref]);
// };

// const CountdownTimer = ({ targetDate }) => {
//     const { t } = useTranslation();

//     const calculateTimeLeft = () => {
//         const difference = +new Date(targetDate) - +new Date();
//         return {
//             days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//             hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//             minutes: Math.floor((difference / 1000 / 60) % 60),
//             seconds: Math.floor((difference / 1000) % 60),
//         };
//     };

//     const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

//     useEffect(() => {
//         const timer = setTimeout(() => {
//             setTimeLeft(calculateTimeLeft());
//         }, 1000);
//         return () => clearTimeout(timer);
//     });

//     return (
//         <div className="countdown-timer">
//             <div><span>{timeLeft.days}</span><p>{t('redefineEvent.days')}</p></div>
//             <div><span>{timeLeft.hours}</span><p>{t('redefineEvent.hours')}</p></div>
//             <div><span>{timeLeft.minutes}</span><p>{t('redefineEvent.minutes')}</p></div>
//             <div><span>{timeLeft.seconds}</span><p>{t('redefineEvent.seconds')}</p></div>
//         </div>
//     );
// };


// const RedefineEvent = () => {
//      const { t, i18n } = useTranslation();
//     const currentLang = i18n.language;
//     const row1Ref = useRef(null);
//     const row2Ref = useRef(null);
//     const row3Ref = useRef(null);

//     useScrollAnimation(row1Ref);
//     useScrollAnimation(row2Ref);
//     useScrollAnimation(row3Ref);

//     const eventConfigs = [
//         { city: 'Ho Chi Minh', hotel: 'JW Marriott Hotel & Suites Saigon', dayOffset: 178, cardClass: 'card-hcm' },
//         { city: 'Ha Noi', hotel: 'Grand Mercure Hanoi', dayOffset: -2, cardClass: 'card-hanoi' }
//     ];

//     const dynamicEvents = eventConfigs.map((config) => {
//         const targetDate = new Date();
//         targetDate.setDate(targetDate.getDate() + config.dayOffset);
//         return {
//             ...config,
//             targetDate,
//             formattedDate: targetDate.toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
//         };
//     });

//     const [isVideoPlaying, setIsVideoPlaying] = useState(false);
//     const videoId = "modMzVGA5RY";
//     const handlePlayVideo = () => setIsVideoPlaying(true);

//     const [showModal, setShowModal] = useState(false);
//     const [selectedEvent, setSelectedEvent] = useState(null);
//     const handleShowModal = (eventData) => { setSelectedEvent(eventData); setShowModal(true); }
//     const handleCloseModal = () => { setShowModal(false); setSelectedEvent(null); }

//     return (
//         <section className="redefine-section">
//             <div className="container">
//                 <div className="redefine-row" ref={row1Ref}>
//                     <div className="redefine-left">
//                         <div className="redefine-video-wrapper">
//                             {isVideoPlaying ? (
//                                 <iframe width="548" height="360" src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title="Market Outlook" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
//                             ) : (
//                                 <div className="video-overlay" onClick={handlePlayVideo}>
//                                     <img src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} alt="Video Thumbnail" className="video-thumbnail" />
//                                     <div className="play-button"></div>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                     <div className="redefine-right">
//                         <h2 className="redefine-title">
//                             <SpotlightText tag="span">{t('redefineEvent.mainTitle').split(': ')[0]}: </SpotlightText>
//                             <SpotlightText tag="span" className='title-chill'>{t('redefineEvent.mainTitle').split(': ')[1]}</SpotlightText>
//                         </h2>
//                         <p className="redefine-text">{t('redefineEvent.description')}</p>
//                         <a className="redefine-btn" href="#contact">{t('redefineEvent.registration')}</a>
//                     </div>
//                 </div>

//                 <div className="redefine-row" ref={row2Ref}>
//                     {dynamicEvents.map((event, index) => (
//                         <div className={index === 0 ? 'redefine-left' : 'redefine-right'} key={event.city}>
//                             <div className={`location-card ${event.cardClass}`}>
//                                 <SpotlightText tag="h3">{event.city}</SpotlightText>
//                                 <div className="location-details">
//                                     <span>
//                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
//                                         {event.formattedDate}
//                                     </span>
//                                     <span>
//                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
//                                         {event.hotel}
//                                     </span>
//                                     <span>
//                                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
//                                         {t('redefineEvent.language')}
//                                     </span>
//                                 </div>
//                                 <CountdownTimer targetDate={event.targetDate} />
//                                 <div className="card-buttons">
//                                     <a className="redefine-btn" href="#contact">{t('redefineEvent.registration')}</a>
//                                     <button className="redefine-btn-outline" onClick={() => handleShowModal(event)}>{t('redefineEvent.agenda')}</button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 <div className="redefine-row reverse-mobile" ref={row3Ref}>
//                     <div className="redefine-left">
//                         <SpotlightText tag="h2" className="redefine-title">{t('redefineEvent.whyAttendTitle')}</SpotlightText>
//                         <ul className="redefine-list">
//                             <li>{t('redefineEvent.whyAttendItems.0')}</li>
//                             <li>{t('redefineEvent.whyAttendItems.1')}</li>
//                             <li>{t('redefineEvent.whyAttendItems.2')}</li>
//                         </ul>
//                     </div>
//                     <div className="redefine-right">
//                         <img src={logoAttend} alt={t('redefineEvent.whyAttendTitle')} className="redefine-image" />
//                     </div>
//                 </div>
//             </div>
//             <AgendaModal show={showModal} handleClose={handleCloseModal} city={selectedEvent?.city} date={selectedEvent?.formattedDate} location={selectedEvent?.hotel} />
//         </section>
//     );
// };
// export default RedefineEvent;


import React, { useRef, useEffect, useState } from 'react';
import './RedefineEvent.css';
import SpotlightText from '../components/support/SpotlightText';
import logoAttend from '../assets/images/home-2008-4-500.jpg';
import AgendaModal from '../components/modal/AgendaModal';
import { useTranslation } from 'react-i18next';

const useScrollAnimation = (ref) => {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        const currentRef = ref.current;
        if (currentRef) { observer.observe(currentRef); }
        return () => { if (currentRef) { observer.unobserve(currentRef); } };
    }, [ref]);
};

const CountdownTimer = ({ targetDate }) => {
    const { t } = useTranslation();

    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    return (
        <div className="countdown-timer">
            <div><span>{timeLeft.days}</span><p>{t('redefineEvent.days')}</p></div>
            <div><span>{timeLeft.hours}</span><p>{t('redefineEvent.hours')}</p></div>
            <div><span>{timeLeft.minutes}</span><p>{t('redefineEvent.minutes')}</p></div>
            <div><span>{timeLeft.seconds}</span><p>{t('redefineEvent.seconds')}</p></div>
        </div>
    );
};

const RedefineEvent = () => {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language;

    const row1Ref = useRef(null);
    const row2Ref = useRef(null);
    const row3Ref = useRef(null);

    useScrollAnimation(row1Ref);
    useScrollAnimation(row2Ref);
    useScrollAnimation(row3Ref);

    const eventConfigs = [
        { key: 'hcm', hotel: 'JW Marriott Hotel & Suites Saigon', dayOffset: 178, cardClass: 'card-hcm' },
        { key: 'hanoi', hotel: 'Grand Mercure Hanoi', dayOffset: -2, cardClass: 'card-hanoi' }
    ];

    const dynamicEvents = eventConfigs.map((config) => {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + config.dayOffset);
        const dateLocale = currentLang === 'vi' ? 'vi-VN' : 'en-GB';
        const formattedDate = targetDate.toLocaleString(dateLocale, { day: 'numeric', month: 'long', year: 'numeric' });
        let cityName = config.key === 'hcm' ? t('redefineEvent.cityHoChiMinh') : t('redefineEvent.cityHaNoi');
        return { ...config, targetDate, formattedDate, city: cityName };
    });

    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const videoId = "modMzVGA5RY";
    const handlePlayVideo = () => setIsVideoPlaying(true);

    const [showModal, setShowModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const handleShowModal = (eventData) => { setSelectedEvent(eventData); setShowModal(true); }
    const handleCloseModal = () => { setShowModal(false); setSelectedEvent(null); }

    return (
        <section className="redefine-section">
            <div className="container">
                <div className="redefine-row" ref={row1Ref}>
                    <div className="redefine-left">
                        <div className="redefine-video-wrapper">
                            {isVideoPlaying ? (
                                <iframe width="548" height="360" src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title="Market Outlook" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                            ) : (
                                <div className="video-overlay" onClick={handlePlayVideo}>
                                    <img src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} alt="Video Thumbnail" className="video-thumbnail" />
                                    <div className="play-button"></div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="redefine-right">
                        <h2 className="redefine-title">
                            <SpotlightText tag="span">{t('redefineEvent.mainTitle').split(': ')[0]}: </SpotlightText>
                            <SpotlightText tag="span" className='title-chill'>{t('redefineEvent.mainTitle').split(': ')[1]}</SpotlightText>
                        </h2>
                        <p className="redefine-text">{t('redefineEvent.description')}</p>
                        <a className="redefine-btn" href="#contact">{t('redefineEvent.registration')}</a>
                    </div>
                </div>

                <div className="redefine-row" ref={row2Ref}>
                    {dynamicEvents.map((event, index) => (
                        <div className={index === 0 ? 'redefine-left' : 'redefine-right'} key={event.key}>
                            <div className={`location-card ${event.cardClass}`}>
                                <SpotlightText tag="h3">{event.city}</SpotlightText>
                                <div className="location-details">
                                    <span>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                        {event.formattedDate}
                                    </span>
                                    <span>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                        {event.hotel}
                                    </span>
                                    <span>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                                        {t('redefineEvent.language')}
                                    </span>
                                </div>
                                <CountdownTimer targetDate={event.targetDate} />
                                <div className="card-buttons">
                                    <a className="redefine-btn" href="#contact">{t('redefineEvent.registration')}</a>
                                    <button className="redefine-btn-outline" onClick={() => handleShowModal(event)}>{t('redefineEvent.agenda')}</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="redefine-row reverse-mobile" ref={row3Ref}>
                    <div className="redefine-left">
                        <SpotlightText tag="h2" className="redefine-title">{t('redefineEvent.whyAttendTitle')}</SpotlightText>
                        <ul className="redefine-list">
                            <li>{t('redefineEvent.whyAttendItems.0')}</li>
                            <li>{t('redefineEvent.whyAttendItems.1')}</li>
                            <li>{t('redefineEvent.whyAttendItems.2')}</li>
                        </ul>
                    </div>
                    <div className="redefine-right">
                        <img src={logoAttend} alt={t('redefineEvent.whyAttendTitle')} className="redefine-image" />
                    </div>
                </div>
            </div>
            <AgendaModal show={showModal}
                handleClose={handleCloseModal}
                city={selectedEvent?.city}
                date={selectedEvent?.formattedDate}
                location={selectedEvent?.hotel} eventKey={selectedEvent?.key} />
        </section>
    );
};
export default RedefineEvent;