
// import React, { useState, useEffect } from 'react';
// import { Navbar, Nav, Container, Button } from 'react-bootstrap';
// import SpotlightText from '../components/support/SpotlightText';
// import savillsLogo from '../assets/images/savills-square.svg';
// import { useTranslation } from 'react-i18next'; 

// import './Header.css'
// const Header = () => {
//     const [t, i18n]=useTranslation();
//     const [isScrolled, setIsScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             setIsScrolled(window.scrollY > 10);
//         };

//         window.addEventListener('scroll', handleScroll);
//         return () => {
//             window.removeEventListener('scroll', handleScroll);
//         };
//     }, []);
//     const changeLanguage=(lng)=>{
//         i18n.changeLanguage(lng);
//     }

//     return (
//         <Navbar
//             bg="light"
//             expand="lg"
//             fixed="top"
//             className={isScrolled ? 'shadow-sm' : ''}
//             style={{
//                 backgroundColor: 'rgba(255, 255, 255, 0.9) !important',
//                 backdropFilter: 'blur(10px)'
//             }}
//         >
//             <Container>
//                 <Navbar.Brand href="#hero" className="py-0">
//                     <img
//                         src={savillsLogo}
//                         alt="Savills logo"
//                         style={{ height: '70px' }}
//                     />
//                 </Navbar.Brand>
//                 <Navbar.Toggle aria-controls="basic-navbar-nav" />
//                 <Navbar.Collapse id="basic-navbar-nav">
//                     <Nav className="ms-auto align-items-center title-header">
//                         <Nav.Link href="#services" className="fw-medium">Services</Nav.Link>
//                         <Nav.Link href="#FeaturedProperties" className="fw-medium">Real Estate</Nav.Link>
//                         <Nav.Link href="#news" className="fw-medium"> News</Nav.Link>
//                         <Nav.Link href="#testimonials" className="fw-medium">Customers</Nav.Link>
//                         <Nav.Link href="#contact"  >

//                             <Button className="btn-contact">Contact</Button>

//                         </Nav.Link>
//                     </Nav>
//                 </Navbar.Collapse>
//             </Container>
//         </Navbar>
//     );
// };

// export default Header;


// Header.jsx (Đã cập nhật)

import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import savillsLogo from '../assets/images/savills-square.svg';
import './Header.css';

const Header = () => {
    const { t, i18n } = useTranslation(); // <- Khởi tạo hook

    const [isScrolled, setIsScrolled] = useState(false);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    //  hàm thay đổi ngôn ngữ
    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };
    const handleNavClick = () => {
        setExpanded(false); // Set trạng thái `expanded` về false  đóng menu
    };

    return (
        <Navbar
            bg="light"
            expand="lg"
            fixed="top"
            expanded={expanded}
            onToggle={() => setExpanded(!expanded)}
            className={isScrolled ? 'shadow-sm' : ''}
            style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9) !important',
                backdropFilter: 'blur(10px)'
            }}
        >
            <Container>
                <Navbar.Brand href="#hero" className="py-0">
                    <img src={savillsLogo} alt="Savills logo" style={{ height: '70px' }} />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center title-header">
                        <Nav.Link href="#services" className="fw-medium" onClick={handleNavClick}>{t('header.services')}</Nav.Link>
                        <Nav.Link href="#FeaturedProperties" className="fw-medium" onClick={handleNavClick}>{t('header.realEstate')}</Nav.Link>
                        <Nav.Link href="#news" className="fw-medium" onClick={handleNavClick}>{t('header.news')}</Nav.Link>
                        <Nav.Link href="#testimonials" className="fw-medium" onClick={handleNavClick}>{t('header.customers')}</Nav.Link>
                        <Nav.Link href="#contact">
                            <Button className="btn-contact" onClick={handleNavClick}>{t('header.contact')}</Button>
                        </Nav.Link>

                        {/*  nút chuyển đổi ngôn ngữ */}
                        <Nav.Link>
                            <Button
                                className="btn-contact"
                                size="sm"
                                onClick={() => changeLanguage(i18n.language === 'en' ? 'vi' : 'en')}
                            >
                                {i18n.language === 'en' ? 'VN' : 'EN'}
                            </Button>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;