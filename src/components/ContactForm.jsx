
// import React, { useRef, useState, useEffect } from 'react';
// import useScrollAnimate from '../hooks/useScrollAnimate';
// import SpotlightText from '../components/support/SpotlightText';
// import './ContactForm.css';

// const ContactForm = () => {
//     const sectionRef = useRef(null);
//     useScrollAnimate(sectionRef);

//     const [formData, setFormData] = useState({
//         name: '', company: '', email: '', phone: '',
//         transactionType: 'Leasing', region: 'North', area: '', message: ''
//     });

//     const [errors, setErrors] = useState({});
//     const [isSubmitted, setIsSubmitted] = useState(false);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));

//         if (errors[name]) {
//             setErrors(prev => ({ ...prev, [name]: null }));
//         }
//     };

//     const validateForm = () => {
//         const newErrors = {};
//         if (!formData.name.trim()) newErrors.name = "Full Name is required.";
//         if (!formData.company.trim()) newErrors.company = "Company is required.";
//         if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";

//         if (!formData.email.trim()) {
//             newErrors.email = "Email is required.";
//         } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//             newErrors.email = "Email format is invalid.";
//         }
//         return newErrors;
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setIsSubmitted(true);
//     };

//     useEffect(() => {
//         if (isSubmitted) {
//             const validationErrors = validateForm();
//             setErrors(validationErrors);

//             if (Object.keys(validationErrors).length === 0) {
//                 alert('Sent successfully. We will respond as soon as possible.');
//                 console.log("Form data submitted:", formData);

//                 setFormData({
//                     name: '', company: '', email: '', phone: '',
//                     transactionType: 'Leasing', region: 'North', area: '', message: ''
//                 });
//             }
//             setIsSubmitted(false);
//         }
//     }, [isSubmitted, formData]);

//     return (
//         <section className="contact-section" id="contact" ref={sectionRef}>
//             <div className="container">
//                 {/*  animation */}
//                 <div className="animation-track">
//                     <div className="animated-vehicle">
//                         <svg viewBox="0 0 150 60" xmlns="http://www.w3.org/2000/svg">
//                             <path d="M 55,25 L 55,5 L 105,5 L 95,15 L 105,25 Z" fill="#E53935" stroke="#000" strokeWidth="1" />
//                             <text x="60" y="19" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#FFF">CONTACT</text>
//                             <path d="M 10,30 C 5,30 5,20 15,20 L 40,20 L 55,30 L 55,50 L 10,50 Z" fill="#FFC107" stroke="#000" strokeWidth="1.5" />
//                             <path d="M 55,30 L 90,30 C 95,30 95,25 90,25 L 60,25 L 55,30 Z" fill="#FBC02D" stroke="#000" strokeWidth="1.5" />
//                             <rect x="55" y="30" width="55" height="20" fill="#FFC107" stroke="#000" strokeWidth="1.5" />
//                             <path d="M 110,50 L 110,30 L 90,30" fill="none" stroke="#000" strokeWidth="1.5" />
//                             <path d="M 20,25 L 35,25 L 45,30 L 20,30 Z" fill="#81D4FA" stroke="#000" strokeWidth="1" />
//                             <circle cx="30" cy="50" r="8" fill="#212121" stroke="#424242" strokeWidth="2" />
//                             <circle cx="95" cy="50" r="8" fill="#212121" stroke="#424242" strokeWidth="2" />
//                             <circle cx="110" cy="45" r="3" fill="#424242" />
//                         </svg>
//                     </div>
//                 </div>

//                 <SpotlightText tag="h2" className="section-title">Tell Us Your Needs</SpotlightText>
//                 <p className="section-subtitle">We will contact you immediately to advise the most suitable solution.</p>

//                 <form className="contact-form" onSubmit={handleSubmit} noValidate>
//                     <div className="form-grid">

//                         <div className="form-group">
//                             <label htmlFor="name">Full Name*</label>
//                             <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={errors.name ? 'input-error' : ''} spellCheck="false" />
//                             {errors.name && <p className="error-message">{errors.name}</p>}
//                         </div>
//                         <div className="form-group">
//                             <label htmlFor="company">Company*</label>
//                             <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={errors.company ? 'input-error' : ''} spellCheck="false" />
//                             {errors.company && <p className="error-message">{errors.company}</p>}
//                         </div>
//                         <div className="form-group">
//                             <label htmlFor="email">Email*</label>
//                             <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'input-error' : ''} spellCheck="false" />
//                             {errors.email && <p className="error-message">{errors.email}</p>}
//                         </div>
//                         <div className="form-group">
//                             <label htmlFor="phone">Phone number*</label>
//                             <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={errors.phone ? 'input-error' : ''} spellCheck="false" />
//                             {errors.phone && <p className="error-message">{errors.phone}</p>}
//                         </div>
//                         <div className="form-group ">
//                             <label htmlFor="transactionType">Transaction Type*</label>
//                             <select id="transactionType" name="transactionType" value={formData.transactionType} onChange={handleChange} required>
//                                 <option value="Leasing">Rent</option>
//                                 <option value="Investment">Invest / Buy</option>
//                             </select>
//                         </div>
//                         <div className="form-group">
//                             <label htmlFor="region">Area*</label>
//                             <select id="region" name="region" value={formData.region} onChange={handleChange} required>
//                                 <option value="North">North</option>
//                                 <option value="Central">Central region</option>
//                                 <option value="South">Southern</option>
//                             </select>
//                         </div>
//                         <div className="form-group full-width">
//                             <label htmlFor="area">Area required (m²)</label>
//                             <input type="text" id="area" name="area" value={formData.area} onChange={handleChange} spellCheck="false" />
//                         </div>
//                         <div className="form-group full-width">
//                             <label htmlFor="message">More Description</label>
//                             <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} spellCheck="false"></textarea>
//                         </div>
//                     </div>
//                     <button type="submit" className="submit-button-from">
//                         Send request
//                     </button>
//                 </form>
//             </div>
//         </section>
//     );
// };

// export default ContactForm;

// ContactForm.jsx (Hoàn chỉnh)
import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next'; // NOTE 1: Import hook
import useScrollAnimate from '../hooks/useScrollAnimate';
import SpotlightText from '../components/support/SpotlightText';
import './ContactForm.css';

const ContactForm = () => {
    // NOTE 2: Khởi tạo hook `t`.
    const { t } = useTranslation();
    const sectionRef = useRef(null);
    useScrollAnimate(sectionRef);

    const [formData, setFormData] = useState({
        name: '', company: '', email: '', phone: '',
        transactionType: 'Leasing', region: 'North', area: '', message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    // NOTE 3: Cập nhật hàm validate để sử dụng các thông báo lỗi đã được dịch.
    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = t('contactForm.validation.name');
        if (!formData.company.trim()) newErrors.company = t('contactForm.validation.company');
        if (!formData.phone.trim()) newErrors.phone = t('contactForm.validation.phone');

        if (!formData.email.trim()) {
            newErrors.email = t('contactForm.validation.emailRequired');
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = t('contactForm.validation.emailInvalid');
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    useEffect(() => {
        if (isSubmitted) {
            const validationErrors = validateForm();
            setErrors(validationErrors);

            if (Object.keys(validationErrors).length === 0) {
                alert('Sent successfully. We will respond as soon as possible.'); // Giữ alert tiếng Anh hoặc tạo alert đa ngôn ngữ
                console.log("Form data submitted:", formData);

                setFormData({
                    name: '', company: '', email: '', phone: '',
                    transactionType: 'Leasing', region: 'North', area: '', message: ''
                });
            }
            setIsSubmitted(false);
        }
    }, [isSubmitted, formData]);

    return (
        <section className="contact-section" id="contact" ref={sectionRef}>
            <div className="container">
                <div className="animation-track">
                    <div className="animated-vehicle">
                        <svg viewBox="0 0 150 60" xmlns="http://www.w3.org/2000/svg">
                            <path d="M 55,25 L 55,5 L 105,5 L 95,15 L 105,25 Z" fill="#E53935" stroke="#000" strokeWidth="1" />
                            <text x="60" y="19" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="bold" fill="#FFF">CONTACT</text>
                            <path d="M 10,30 C 5,30 5,20 15,20 L 40,20 L 55,30 L 55,50 L 10,50 Z" fill="#FFC107" stroke="#000" strokeWidth="1.5" />
                            <path d="M 55,30 L 90,30 C 95,30 95,25 90,25 L 60,25 L 55,30 Z" fill="#FBC02D" stroke="#000" strokeWidth="1.5" />
                            <rect x="55" y="30" width="55" height="20" fill="#FFC107" stroke="#000" strokeWidth="1.5" />
                            <path d="M 110,50 L 110,30 L 90,30" fill="none" stroke="#000" strokeWidth="1.5" />
                            <path d="M 20,25 L 35,25 L 45,30 L 20,30 Z" fill="#81D4FA" stroke="#000" strokeWidth="1" />
                            <circle cx="30" cy="50" r="8" fill="#212121" stroke="#424242" strokeWidth="2" />
                            <circle cx="95" cy="50" r="8" fill="#212121" stroke="#424242" strokeWidth="2" />
                            <circle cx="110" cy="45" r="3" fill="#424242" />
                        </svg>
                    </div>
                </div>

                <SpotlightText tag="h2" className="section-title">{t('contactForm.title')}</SpotlightText>
                <p className="section-subtitle">{t('contactForm.subtitle')}</p>

                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-grid">

                        {/* NOTE 4: Dịch toàn bộ các label và option trong form */}
                        <div className="form-group">
                            <label htmlFor="name">{t('contactForm.fullName')}</label>
                            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={errors.name ? 'input-error' : ''} spellCheck="false" />
                            {errors.name && <p className="error-message">{errors.name}</p>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="company">{t('contactForm.company')}</label>
                            <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={errors.company ? 'input-error' : ''} spellCheck="false" />
                            {errors.company && <p className="error-message">{errors.company}</p>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">{t('contactForm.email')}</label>
                            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'input-error' : ''} spellCheck="false" />
                            {errors.email && <p className="error-message">{errors.email}</p>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">{t('contactForm.phone')}</label>
                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={errors.phone ? 'input-error' : ''} spellCheck="false" />
                            {errors.phone && <p className="error-message">{errors.phone}</p>}
                        </div>
                        <div className="form-group ">
                            <label htmlFor="transactionType">{t('contactForm.transactionType')}</label>
                            <select id="transactionType" name="transactionType" value={formData.transactionType} onChange={handleChange} required>
                                <option value="Leasing">{t('contactForm.rent')}</option>
                                <option value="Investment">{t('contactForm.invest')}</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="area">{t('contactForm.area')}</label>
                            <select id="area" name="area" value={formData.area} onChange={handleChange} required>
                                <option value="North">{t('contactForm.north')}</option>
                                <option value="Central">{t('contactForm.central')}</option>
                                <option value="South">{t('contactForm.south')}</option>
                            </select>
                        </div>
                        <div className="form-group full-width">
                            <label htmlFor="area">{t('contactForm.areaRequired')}</label>
                            <input type="text" id="area" name="area" value={formData.area} onChange={handleChange} spellCheck="false" />
                        </div>
                        <div className="form-group full-width">
                            <label htmlFor="message">{t('contactForm.moreDescription')}</label>
                            <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} spellCheck="false"></textarea>
                        </div>
                    </div>
                    <button type="submit" className="submit-button-from">
                        {t('contactForm.sendRequest')}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;