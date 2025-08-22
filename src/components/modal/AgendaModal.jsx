// import React from "react";
// import { Modal } from "react-bootstrap";
// import './AgendaModal.css';
// import imageAgenda from '../../assets/images/Savills-Cube-Pattern-Crops-Yellow-3-1.png';



// const agendaData = {
//     'Ho Chi Minh': {
//         headerImage: imageAgenda,
//         agenda: [
//             { time: '8:30 - 9:00 AM', topic: 'Welcome & Check-in' },
//             { time: '9:00 - 9:15 AM', topic: 'Opening Remarks' },
//             { time: '9:15 - 10:00 AM', topic: 'HCMC Real Estate Market H1/2025' },
//             { time: '10:00 - 10:45 AM', topic: 'Investment Opportunities in the South' },
//             { time: '10:45 - 11:00 AM', topic: 'Q&A and Networking' },
//         ],
//     },
//     'Ha Noi': {
//         headerImage: imageAgenda,
//         agenda: [
//             { time: '9:00 - 9:30 AM', topic: 'Welcome & Check-in' },
//             { time: '9:30 - 9:40 AM', topic: 'Opening Speech' },
//             { time: '9:40 - 9:50 AM', topic: 'Industrial real estate market update H1/2025' },
//             { time: '9:50 - 10:10 AM', topic: 'Ha Noi office market update H1/2025 and introduction of Oriental Square' },
//             { time: '10:10 - 11:00 AM', topic: 'Site inspection' },
//         ],
//     }
// };

// const AgendaModal = ({ show, handleClose, city, date, location }) => {
//     const currentEventData = agendaData[city];
//     if (!city || !currentEventData) {
//         return null;
//     }
//     return (
//         <Modal show={show} onHide={handleClose} centered size="lg" dialogClassName="agenda-modal-dialog">
//             <Modal.Header className="agenda-header" style={{ backgroundImage: `url(${currentEventData.headerImage})` }}>
//                 <Modal.Title>{city}</Modal.Title>
//                 <button type="button" className="agenda-close-btn" onClick={handleClose}>
//                     &times;
//                 </button>
//             </Modal.Header>
//             <Modal.Body className="agenda-body">
//                 <div className="agenda-details">
//                     <span>
//                         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
//                         {date}
//                     </span>
//                     <span>
//                         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
//                         {location}
//                     </span>
//                 </div>

//                 <div className="agenda-list">
//                     <h5>Agenda</h5>
//                     {currentEventData.agenda.map((item, index) => (
//                         <div key={index} className="agenda-item">
//                             <span className="agenda-item-time">{item.time}</span>
//                             <span className="agenda-item-topic">{item.topic}</span>
//                         </div>
//                     ))}
//                 </div>
//             </Modal.Body>
//         </Modal>
//     );
// };

// export default AgendaModal;

import React from "react";
import { Modal } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import './AgendaModal.css';
import imageAgenda from '../../assets/images/Savills-Cube-Pattern-Crops-Yellow-3-1.png';

const AgendaModal = ({ show, handleClose, eventKey, city, date, location }) => {
    const { t } = useTranslation();
    const currentEventData = t(`agendaModal.items.${eventKey}`, { returnObjects: true });

    if (!eventKey || !Array.isArray(currentEventData)) { // Thêm kiểm tra Array.isArray
        return null;
    }

    return (
        <Modal show={show} onHide={handleClose} centered size="lg" dialogClassName="agenda-modal-dialog">
            <Modal.Header className="agenda-header" style={{ backgroundImage: `url(${imageAgenda})` }}>
                <Modal.Title>{city}</Modal.Title>
                <button type="button" className="agenda-close-btn" onClick={handleClose}>
                    &times;
                </button>
            </Modal.Header>
            <Modal.Body className="agenda-body">
                <div className="agenda-details">
                    {/* NOTE: ĐÃ KHÔI PHỤC LẠI CÁC ICON SVG BỊ THIẾU */}
                    <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        {date}
                    </span>
                    <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        {location}
                    </span>
                </div>

                <div className="agenda-list">
                    <h5>{t('agendaModal.title')}</h5>
                    {currentEventData.map((item, index) => (
                        <div key={index} className="agenda-item">
                            <span className="agenda-item-time">{item.time}</span>
                            <span className="agenda-item-topic">{item.topic}</span>
                        </div>
                    ))}
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default AgendaModal;