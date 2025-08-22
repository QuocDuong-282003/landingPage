
// import React, { useState, useEffect } from 'react';
// import './Footer.css';

// const footerLinksData = [
//     {
//         title: 'Residential Property',
//         subColumns: [
//             { title: 'FOR SALE', links: ['Property for Sale in Vietnam', 'Houses for Sale in Vietnam', 'Property for sale in Hanoi', 'Property for sale in Danang', 'Apartment for sale', 'Penthouse for sale', 'Villa for sale'] },
//             { title: 'FOR RENT', links: ['Property for rent in Hanoi', 'Property for rent in Danang', 'Property for rent in Ho Chi Minh', 'Apartment for rent', 'Penthouse for rent', 'Serviced apartment for rent', 'Studio for rent'] }
//         ]
//     },
//     {
//         title: 'Commercial Property',
//         subColumns: [
//             { title: 'FOR SALE', links: ['Commercial property...', 'Development propert...', 'Flexible office space', 'Hotel for sale', 'Industrial properties f...', 'Leisure property for s...', 'Offices for sale'] },
//             { title: 'FOR RENT', links: ['Industrial property for...', 'Office property for rent', 'Retail property for rent'] }
//         ]
//     },
//     {
//         title: 'International',
//         links: ['International Residential', 'Property for sale in the UK', 'Property for sale in Australia'],
//         secondaryTitle: 'Offices',
//         secondaryLinks: ['Hanoi office', 'HCMC office', 'Find an office worldwide']
//     },
//     {
//         title: 'Services',
//         links: ['Advisory', 'Investment', 'Residential', 'Industrial', 'Buying or Selling', 'Leasing or Renting', 'Property Management', 'Sustainability and ESG', 'Consultancy', 'Office', 'Retail', 'Research', 'Valuation', 'S22M']
//     },
//     {
//         title: 'More Information',
//         links: ['Insight & Option', 'Research Articles', 'Accessibility', 'Privacy & Cookies', 'Manage Cookies', 'Sitemap', 'Terms & Conditions'],
//         secondaryTitle: 'Talk to Us',
//         secondaryLinks: ['Careers with Savills', 'Find a Savills Office', 'Find a Savills Employee']
//     }
// ];

// const Footer = () => {
//     const [formData, setFormData] = useState({ name: '', email: '' });

//     const [errors, setErrors] = useState({});
//     const [isSubmitted, setIsSubmitted] = useState(false);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));

//         if (errors[name]) {
//             setErrors(prev => ({ ...prev, [name]: null }));
//         }
//     };

//     const validateSubscribeForm = () => {
//         const newErrors = {};
//         if (!formData.name.trim()) {
//             newErrors.name = "Name is required.";
//         }
//         if (!formData.email.trim()) {
//             newErrors.email = "Email is required.";
//         } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//             newErrors.email = "Email format is invalid.";
//         }
//         return newErrors;
//     };

//     const handleSubmitSend = (e) => {
//         e.preventDefault();
//         setIsSubmitted(true);
//     };

//     useEffect(() => {
//         if (isSubmitted) {
//             const validationErrors = validateSubscribeForm();
//             setErrors(validationErrors);

//             if (Object.keys(validationErrors).length === 0) {
//                 alert("Sent successfully. We will respond as soon as possible.");
//                 console.log("Subscription data submitted:", formData);
//                 setFormData({ name: '', email: '' });
//             }

//             setIsSubmitted(false);
//         }
//     }, [isSubmitted, formData]);

//     return (
//         <footer className="footer">
//             <div className="container">
//                 <div className="footer-top">
//                     <h4>Subscribe to receive exclusive news and listings</h4>

//                     <form className="subscribe-form" onSubmit={handleSubmitSend} noValidate>
//                         <input
//                             type="text"
//                             name="name"
//                             placeholder="Name*"
//                             value={formData.name}
//                             onChange={handleChange}
//                             className={errors.name ? 'input-error' : ''}
//                             spellCheck="false"
//                         />
//                         <input
//                             type="email"
//                             name="email"
//                             placeholder="Email Address*"
//                             value={formData.email}
//                             onChange={handleChange}
//                             className={errors.email ? 'input-error' : ''}
//                             spellCheck="false"
//                         />
//                         <button type="submit">Send</button>
//                     </form>
//                 </div>

//                 <div className="footer-links">
//                     {footerLinksData.map((column, index) => (
//                         <div key={index} className="footer-column">
//                             <h5>{column.title}</h5>
//                             {column.subColumns ? (
//                                 <div className="footer-sub-columns-container">
//                                     {column.subColumns.map((sub, subIndex) => (
//                                         <div key={subIndex} className="footer-sub-column">
//                                             <h6>{sub.title}</h6>
//                                             <ul>
//                                                 {sub.links.map((link, linkIndex) => <li key={linkIndex}><a href="#">{link}</a></li>)}
//                                             </ul>
//                                         </div>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <ul>
//                                     {column.links.map((link, linkIndex) => <li key={linkIndex}><a href="#">{link}</a></li>)}
//                                 </ul>
//                             )}
//                             {column.secondaryTitle && (
//                                 <div className="footer-secondary-section">
//                                     <h5>{column.secondaryTitle}</h5>
//                                     <ul>
//                                         {column.secondaryLinks.map((link, linkIndex) => <li key={linkIndex}><a href="#">{link}</a></li>)}
//                                     </ul>
//                                 </div>
//                             )}
//                         </div>
//                     ))}
//                 </div>

//                 <div className="footer-bottom">
//                     <p>&copy; {new Date().getFullYear()} Savills Vietnam. All rights reserved.</p>
//                     <div className="social-links">
//                         <a href="https://www.linkedin.com/">LinkedIn</a>
//                         <a href="https://www.facebook.com/Webie.Vietnam">Facebook</a>
//                         <a href="https://www.instagram.com/">Instagram</a>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// };

// export default Footer;


// Footer.jsx (Hoàn chỉnh)
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Footer.css';

// NOTE 1: Xóa mảng footerLinksData tĩnh ở đây. Dữ liệu giờ sẽ được quản lý bởi i18n.js.

const Footer = () => {
    // NOTE 2: Khởi tạo hook `t`.
    const { t } = useTranslation();

    // NOTE 3: Lấy mảng dữ liệu đã được dịch từ file i18n.js.
    const footerLinksData = t('footer.links', { returnObjects: true });

    // NOTE 4: Toàn bộ logic validation và state giữ nguyên, chỉ cập nhật chuỗi thông báo lỗi.
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const validateSubscribeForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = t('footer.validation.name');
        if (!formData.email.trim()) newErrors.email = t('footer.validation.emailRequired');
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = t('footer.validation.emailInvalid');
        return newErrors;
    };

    const handleSubmitSend = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    useEffect(() => {
        if (isSubmitted) {
            const validationErrors = validateSubscribeForm();
            setErrors(validationErrors);
            if (Object.keys(validationErrors).length === 0) {
                alert("Sent successfully. We will respond as soon as possible.");
                console.log("Subscription data submitted:", formData);
                setFormData({ name: '', email: '' });
            }
            setIsSubmitted(false);
        }
    }, [isSubmitted, formData]);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <h4>{t('footer.subscribeTitle')}</h4>
                    <form className="subscribe-form" onSubmit={handleSubmitSend} noValidate>
                        <input
                            type="text"
                            name="name"
                            placeholder={t('footer.namePlaceholder')}
                            value={formData.name}
                            onChange={handleChange}
                            className={errors.name ? 'input-error' : ''}
                            spellCheck="false"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder={t('footer.emailPlaceholder')}
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'input-error' : ''}
                            spellCheck="false"
                        />
                        <button type="submit">{t('footer.send')}</button>
                    </form>
                </div>

                <div className="footer-links">
                    {/* NOTE 5: Lặp qua mảng dữ liệu đã được dịch */}
                    {footerLinksData.map((column, index) => (
                        <div key={index} className="footer-column">
                            <h5>{column.title}</h5>
                            {column.subColumns ? (
                                <div className="footer-sub-columns-container">
                                    {column.subColumns.map((sub, subIndex) => (
                                        <div key={subIndex} className="footer-sub-column">
                                            <h6>{sub.title}</h6>
                                            <ul>
                                                {sub.links.map((link, linkIndex) => <li key={linkIndex}><a href="#">{link}</a></li>)}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <ul>
                                    {column.links.map((link, linkIndex) => <li key={linkIndex}><a href="#">{link}</a></li>)}
                                </ul>
                            )}
                            {column.secondaryTitle && (
                                <div className="footer-secondary-section">
                                    <h5>{column.secondaryTitle}</h5>
                                    <ul>
                                        {column.secondaryLinks.map((link, linkIndex) => <li key={linkIndex}><a href="#">{link}</a></li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="footer-bottom">
                    <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
                    <div className="social-links">
                        <a href="https://www.linkedin.com/">LinkedIn</a>
                        <a href="https://www.facebook.com/Webie.Vietnam">Facebook</a>
                        <a href="https://www.instagram.com/">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;