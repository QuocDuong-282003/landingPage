import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        debug: true,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        resources: {
            en: {
                translation: {
                    // Header
                    header: { services: 'Services', realEstate: 'Real Estate', news: 'News', customers: 'Customers', contact: 'Contact', },
                    // Hero Section
                    hero: { title: 'Savills Vietnam – Industrial Real Estate & Comprehensive Consultancy', subtitle: 'From Valuation, Investment, Lease/Purchase To Market Research All In One.', ctaButton: 'Get Consultation Now', },
                    // Services Section
                    services: {
                        title: 'Comprehensive Consulting Services',
                        items: [
                            { title: 'Asset valuation', description: 'Providing accurate and reliable valuation services for all types of industrial assets.' },
                            { title: 'Appraisal report', description: 'Conduct detailed due diligence reports to help clients make safe investment decisions.' },
                            { title: 'Market research', description: 'In-depth analysis of market trends, providing a comprehensive and strategic view.' },
                        ]
                    },
                    // Featured Properties
                    featuredProperties: {
                        title: 'Featured Real Estate',
                        projects: [
                            { title: 'Six Senses Con Dao', items: ['Modern townhouse design', 'Central location for convenient travel', 'Green space and full amenities', 'Sustainable added value', 'Clear legal, separate pink book',], },
                            { title: 'ICON 40 Ha Long', items: ['View of the sea and Tuan Chau island', 'Modern, luxurious architectural design', 'High-class amenities of 5-star resort standard', 'Living space in harmony with nature', 'Prime location in the center of Ha Long',], },
                            { title: 'Ha Long Residential Area', items: ['InterContinental brand', 'Prime location on Ha Long Bay', 'International standard management and utility services', 'Luxurious, modern design with sea view', 'Private, classy living space',], },
                            { title: 'Asian-European Architecture', items: ['Private hilltop location west of Bai Chay bridge', 'Panoramic view of Ha Long Bay and city', 'Unique architecture in Asian - European style', 'Luxurious and diverse internal facilities', 'Living space in harmony with nature',], },
                        ]
                    },
                    //trucstIndicators
                    trustIndicators: [
                        { label: 'Leased area (m²)' },
                        { label: 'Sold area (m²)' },
                        { label: 'Total transaction value' },
                        { label: 'Partnership Agreement' },
                    ],
                    // Redefine Event
                    redefineEvent: {
                        mainTitle: 'REDEFINE: 2024 Review & 2025 Outlook',
                        description: "Viet Nam's real estate market is evolving, and 2025 presents a chance to redefine strategies and strengthen your position. This event provides clear, data-driven insights from H2/2024 to help you navigate market changes, identify opportunities, and prepare for a growth.",
                        whyAttendTitle: 'Why Attend?',
                        whyAttendItems: ['Understand the factors redefining investment, growth, and development in 2025.', 'Leverage insights to refine your strategic decisions and gain a competitive edge.', 'Connect with industry leaders shaping the future of Viet Nam\'s real estate market.',],
                        registration: 'Registration', agenda: 'Agenda', language: 'Vietnamese',
                        cityHoChiMinh: 'Ho Chi Minh', cityHaNoi: 'Ha Noi',
                        days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds',
                    },
                    // Experts Section
                    experts: {
                        title: 'Our Experts',
                        items: [
                            { title: 'DEPUTY MANAGING DIRECTOR' },
                            { title: 'RESEARCH & S22M' },
                            { title: 'PROPERTY MANAGEMENT' },
                            { title: 'ADVISORY' },
                            { title: 'DEPUTY MANAGING DIRECTOR' }, // Lặp lại cho slide cuối
                            { title: 'RESEARCH & S22M' }, // Lặp lại cho slide cuối
                        ]
                    },
                    // NewsAndReport
                    newsAndReports: {
                        title: 'Latest News & Reports',
                        readMore: 'Read more →',
                        items: [
                            { type: 'Report', title: 'Industrial Insider 9M/2024: New Wave', date: 'October 25, 2024' },
                            { type: 'News', title: 'Top 5 Benefits of Cross-docking', date: 'August 11, 2025' },
                            { type: 'Market', title: 'Industrial Hotspot: Exploring Hai Phong Potential', date: 'July 16, 2025' },
                            { type: 'International', title: 'World Hotspots: Exploring International Potential', date: 'July 16, 2025' },
                            { type: 'New Market', title: 'Industrial Hotspots: Exploring Other Potentials', date: 'July 16, 2025' }
                        ]
                    },
                    // Testimonials Section
                    testimonials: {
                        title: 'What Our Customers Say About Us',
                        items: [
                            { quote: "Savills Industrial did an excellent job, helping us find the perfect premises quickly.", company: "TRIAC COMPOSITES (Australia)" },
                            { quote: "Thanks to their expertise we built the plant in record time. Highly recommended.", company: "HZO (US)" },
                            { quote: "Savills Industrial's efficient and professional support exceeded all our expectations.", company: "MEDTRONIC VIETNAM (US)" }
                        ]
                    },
                    // Contact Form
                    contactForm: {
                        title: 'Tell Us Your Needs',
                        subtitle: 'We will contact you immediately to advise the most suitable solution.',
                        fullName: 'Full Name*', company: 'Company*', email: 'Email*', phone: 'Phone number*',
                        transactionType: 'Transaction Type*', rent: 'Rent', invest: 'Invest / Buy', area: 'Area*',
                        north: 'North', central: 'Central region', south: 'Southern', areaRequired: 'Area required (m²)',
                        moreDescription: 'More Description', sendRequest: 'Send request',
                        validation: {
                            name: "Full Name is required.",
                            company: "Company is required.",
                            phone: "Phone number is required.",
                            emailRequired: "Email is required.",
                            emailInvalid: "Email format is invalid."
                        }
                    },
                    //footer
                    footer: {
                        subscribeTitle: 'Subscribe to receive exclusive news and listings',
                        namePlaceholder: 'Name*',
                        emailPlaceholder: 'Email Address*',
                        send: 'Send',
                        copyright: '© {{year}} Savills Vietnam. All rights reserved.',
                        validation: {
                            name: "Name is required.",
                            emailRequired: "Email is required.",
                            emailInvalid: "Email format is invalid."
                        },
                        links: [
                            {
                                title: 'Residential Property',
                                subColumns: [
                                    { title: 'FOR SALE', links: ['Property for Sale in Vietnam', 'Houses for Sale in Vietnam', 'Property for sale in Hanoi', 'Property for sale in Danang', 'Apartment for sale', 'Penthouse for sale', 'Villa for sale'] },
                                    { title: 'FOR RENT', links: ['Property for rent in Hanoi', 'Property for rent in Danang', 'Property for rent in Ho Chi Minh', 'Apartment for rent', 'Penthouse for rent', 'Serviced apartment for rent', 'Studio for rent'] }
                                ]
                            },
                            {
                                title: 'Commercial Property',
                                subColumns: [
                                    { title: 'FOR SALE', links: ['Commercial property', 'Development property', 'Flexible office space', 'Hotel for sale', 'Industrial properties for sale', 'Leisure property for sale', 'Offices for sale'] },
                                    { title: 'FOR RENT', links: ['Industrial property for rent', 'Office property for rent', 'Retail property for rent'] }
                                ]
                            },
                            {
                                title: 'International',
                                links: ['International Residential', 'Property for sale in the UK', 'Property for sale in Australia'],
                                secondaryTitle: 'Offices',
                                secondaryLinks: ['Hanoi office', 'HCMC office', 'Find an office worldwide']
                            },
                            {
                                title: 'Services',
                                links: ['Advisory', 'Investment', 'Residential', 'Industrial', 'Buying or Selling', 'Leasing or Renting', 'Property Management', 'Sustainability and ESG', 'Consultancy', 'Office', 'Retail', 'Research', 'Valuation', 'S22M']
                            },
                            {
                                title: 'More Information',
                                links: ['Insight & Option', 'Research Articles', 'Accessibility', 'Privacy & Cookies', 'Manage Cookies', 'Sitemap', 'Terms & Conditions'],
                                secondaryTitle: 'Talk to Us',
                                secondaryLinks: ['Careers with Savills', 'Find a Savills Office', 'Find a Savills Employee']
                            }
                        ]
                    },
                    agendaModal: {
                        title: 'Agenda',
                        items: {
                            hcm: [
                                { time: '8:30 - 9:00 AM', topic: 'Welcome & Check-in' },
                                { time: '9:00 - 9:15 AM', topic: 'Opening Remarks' },
                                { time: '9:15 - 10:00 AM', topic: 'HCMC Real Estate Market H1/2025' },
                                { time: '10:00 - 10:45 AM', topic: 'Investment Opportunities in the South' },
                                { time: '10:45 - 11:00 AM', topic: 'Q&A and Networking' },
                            ],
                            hanoi: [
                                { time: '9:00 - 9:30 AM', topic: 'Welcome & Check-in' },
                                { time: '9:30 - 9:40 AM', topic: 'Opening Speech' },
                                { time: '9:40 - 9:50 AM', topic: 'Industrial real estate market update H1/2025' },
                                { time: '9:50 - 10:10 AM', topic: 'Ha Noi office market update H1/2025 and introduction of Oriental Square' },
                                { time: '10:10 - 11:00 AM', topic: 'Site inspection' },
                            ]
                        }
                    }
                }
            },
            vi: {
                translation: {
                    // Header
                    header: { services: 'Dịch Vụ', realEstate: 'Bất Động Sản', news: 'Tin Tức', customers: 'Khách Hàng', contact: 'Liên Hệ', },
                    // Hero Section
                    hero: { title: 'Savills Việt Nam – Bất Động Sản Công Nghiệp Và Tư Vấn Toàn Diện', subtitle: 'Từ Định giá, Đầu tư, Thuê/Mua đến Nghiên cứu Thị trường trong một.', ctaButton: 'Nhận Tư Vấn Ngay', },
                    // Services Section
                    services: {
                        title: 'Dịch Vụ Tư Vấn Toàn Diện',
                        items: [
                            { title: 'Định giá tài sản', description: 'Cung cấp dịch vụ định giá chính xác và đáng tin cậy cho mọi loại tài sản công nghiệp.' },
                            { title: 'Báo cáo thẩm định', description: 'Thực hiện các báo cáo thẩm định chi tiết giúp khách hàng đưa ra quyết định đầu tư an toàn.' },
                            { title: 'Nghiên cứu thị trường', description: 'Phân tích sâu sắc xu hướng thị trường, cung cấp cái nhìn toàn diện và chiến lược.' },
                        ]
                    },
                    // Featured Properties
                    featuredProperties: {
                        title: 'Bất Động Sản Nổi Bật',
                        projects: [
                            { title: 'Six Senses Côn Đảo', items: ['Thiết kế nhà phố hiện đại', 'Vị trí trung tâm thuận tiện di chuyển', 'Không gian xanh và tiện ích đầy đủ', 'Giá trị gia tăng bền vững', 'Pháp lý rõ ràng, sổ hồng riêng',], },
                            { title: 'ICON 40 Hạ Long', items: ['Tầm nhìn hướng biển và đảo Tuần Châu', 'Thiết kế kiến trúc hiện đại, sang trọng', 'Tiện ích đẳng cấp tiêu chuẩn resort 5 sao', 'Không gian sống hòa hợp với thiên nhiên', 'Vị trí đắc địa tại trung tâm Hạ Long',], },
                            { title: 'Khu Dân Cư Hạ Long', items: ['Thương hiệu InterContinental', 'Vị trí đắc địa bên Vịnh Hạ Long', 'Dịch vụ quản lý và tiện ích tiêu chuẩn quốc tế', 'Thiết kế sang trọng, hiện đại với tầm nhìn hướng biển', 'Không gian sống riêng tư, đẳng cấp',], },
                            { title: 'Kiến Trúc Á - Âu', items: ['Vị trí đồi riêng biệt phía tây cầu Bãi Cháy', 'Tầm nhìn toàn cảnh Vịnh Hạ Long và thành phố', 'Kiến trúc độc đáo theo phong cách Á - Âu', 'Tiện ích nội khu sang trọng và đa dạng', 'Không gian sống hòa hợp với thiên nhiên',], },
                        ]
                    },
                    //trustIndicators
                    trustIndicators: [
                        { label: 'Diện tích đã cho thuê (m²)' },
                        { label: 'Diện tích đã bán (m²)' },
                        { label: 'Tổng giá trị giao dịch' },
                        { label: 'Thỏa thuận hợp tác' },
                    ],
                    // Redefine Event
                    redefineEvent: {
                        mainTitle: 'REDEFINE: Tổng Kết 2024 Và Triển Vọng 2025',
                        description: 'Thị trường bất động sản Việt Nam đang phát triển và 2025 là cơ hội để định hình lại chiến lược và củng cố vị thế của bạn. Sự kiện này cung cấp thông tin chi tiết, dựa trên dữ liệu từ H2/2024 để giúp bạn điều hướng thay đổi, xác định cơ hội và chuẩn bị cho sự tăng trưởng.',
                        whyAttendTitle: 'Tại sao nên tham dự?',
                        whyAttendItems: ['Hiểu rõ các yếu tố định hình lại đầu tư, tăng trưởng và phát triển trong năm 2025.', 'Tận dụng thông tin chuyên sâu để hoàn thiện các quyết định chiến lược và giành lợi thế cạnh tranh.', 'Kết nối với các nhà lãnh đạo ngành đang định hình tương lai của thị trường bất động sản Việt Nam.',],
                        registration: 'Đăng Ký', agenda: 'Chương Trình', cityHoChiMinh: 'Hồ Chí Minh',
                        cityHaNoi: 'Hà Nội', language: 'Tiếng Việt', days: 'Ngày', hours: 'Giờ', minutes: 'Phút', seconds: 'Giây',
                    },
                    // Experts Section
                    experts: {
                        title: 'Chuyên Gia Của Chúng Tôi',
                        items: [
                            { title: 'PHÓ TỔNG GIÁM ĐỐC' },
                            { title: 'NGHIÊN CỨU Và S22M' },
                            { title: 'QUẢN LÝ TÀI SẢN' },
                            { title: 'TƯ VẤN' },
                            { title: 'PHÓ TỔNG GIÁM ĐỐC' },
                            { title: 'NGHIÊN CỨU Và S22M' },
                        ]
                    },
                    // NewsAndReport
                    newsAndReports: {
                        title: 'Tin Tức Và Báo Cáo Mới Nhất',
                        readMore: 'Đọc thêm →',
                        items: [
                            { type: 'Báo Cáo', title: 'Toàn Cảnh Công Nghiệp 9T/2024: Làn Sóng Mới', date: '25 tháng 10, 2024' },
                            { type: 'Tin Tức', title: 'Top 5 Lợi Ích Của Cross-docking', date: '11 tháng 8, 2025' },
                            { type: 'Thị Trường', title: 'Điểm Nóng Công Nghiệp: Khám Phá Tiềm Năng Hải Phòng', date: '16 tháng 7, 2025' },
                            { type: 'Quốc Tế', title: 'Điểm Nóng Thế Giới: Khám Phá Tiềm Năng Quốc Tế', date: '16 tháng 7, 2025' },
                            { type: 'Thị Trường Mới', title: 'Điểm Nóng Công Nghiệp: Khám Phá Các Tiềm Năng Khác', date: '16 tháng 7, 2025' }
                        ]
                    },
                    // Testimonials Section
                    testimonials: {
                        title: 'Khách Hàng Nói Gì Về Chúng Tôi',
                        items: [
                            { quote: "Savills Industrial đã làm rất tốt, giúp chúng tôi tìm được mặt bằng hoàn hảo một cách nhanh chóng.", company: "TRIAC COMPOSITES (Úc)" },
                            { quote: "Nhờ chuyên môn của họ, chúng tôi đã xây dựng nhà máy trong thời gian kỷ lục. Rất khuyến khích.", company: "HZO (Mỹ)" },
                            { quote: "Sự hỗ trợ hiệu quả và chuyên nghiệp của Savills Industrial đã vượt xa mọi mong đợi của chúng tôi.", company: "MEDTRONIC VIETNAM (Mỹ)" }
                        ]
                    },
                    // Contact Form
                    contactForm: {
                        title: 'Cho Chúng Tôi Biết Nhu Cầu Của Bạn',
                        subtitle: 'Chúng tôi sẽ liên hệ ngay để tư vấn giải pháp phù hợp nhất.',
                        fullName: 'Họ và Tên*', company: 'Công ty*', email: 'Email*', phone: 'Số điện thoại*',
                        transactionType: 'Loại giao dịch*', rent: 'Thuê', invest: 'Đầu tư / Mua', area: 'Khu vực*',
                        north: 'Miền Bắc', central: 'Miền Trung', south: 'Miền Nam', areaRequired: 'Diện tích yêu cầu (m²)',
                        moreDescription: 'Mô tả thêm', sendRequest: 'Gửi yêu cầu',
                        validation: {
                            name: "Vui lòng nhập họ và tên.",
                            company: "Vui lòng nhập tên công ty.",
                            phone: "Vui lòng nhập số điện thoại.",
                            emailRequired: "Vui lòng nhập email.",
                            emailInvalid: "Định dạng email không hợp lệ."
                        }
                    },
                    footer: {
                        subscribeTitle: 'Đăng ký để nhận tin tức và danh sách độc quyền',
                        namePlaceholder: 'Tên của bạn*',
                        emailPlaceholder: 'Địa chỉ Email*',
                        send: 'Gửi',
                        copyright: '© {{year}} Savills Vietnam. Mọi quyền được bảo lưu.',
                        validation: {
                            name: "Vui lòng nhập tên.",
                            emailRequired: "Vui lòng nhập email.",
                            emailInvalid: "Định dạng email không hợp lệ."
                        },
                        links: [
                            {
                                title: 'Bất Động Sản Nhà Ở',
                                subColumns: [
                                    { title: 'ĐỂ BÁN', links: ['BĐS bán tại Việt Nam', 'Nhà bán tại Việt Nam', 'BĐS bán tại Hà Nội', 'BĐS bán tại Đà Nẵng', 'Căn hộ bán', 'Penthouse bán', 'Biệt thự bán'] },
                                    { title: 'CHO THUÊ', links: ['BĐS cho thuê tại Hà Nội', 'BĐS cho thuê tại Đà Nẵng', 'BĐS cho thuê tại TP.HCM', 'Căn hộ cho thuê', 'Penthouse cho thuê', 'Căn hộ dịch vụ cho thuê', 'Studio cho thuê'] }
                                ]
                            },
                            {
                                title: 'Bất Động Sản Thương Mại',
                                subColumns: [
                                    { title: 'ĐỂ BÁN', links: ['BĐS thương mại', 'BĐS dự án', 'Văn phòng linh hoạt', 'Khách sạn bán', 'BĐS công nghiệp bán', 'BĐS nghỉ dưỡng bán', 'Văn phòng bán'] },
                                    { title: 'CHO THUÊ', links: ['BĐS công nghiệp cho thuê', 'Văn phòng cho thuê', 'Mặt bằng bán lẻ cho thuê'] }
                                ]
                            },
                            {
                                title: 'Quốc Tế',
                                links: ['Nhà ở Quốc tế', 'BĐS bán tại Anh', 'BĐS bán tại Úc'],
                                secondaryTitle: 'Văn Phòng',
                                secondaryLinks: ['Văn phòng Hà Nội', 'Văn phòng TP.HCM', 'Tìm văn phòng toàn cầu']
                            },
                            {
                                title: 'Dịch Vụ',
                                links: ['Tư vấn', 'Đầu tư', 'Nhà ở', 'Công nghiệp', 'Mua hoặc Bán', 'Cho thuê', 'Quản lý Bất động sản', 'Bền vững và ESG', 'Thẩm định', 'Văn phòng', 'Bán lẻ', 'Nghiên cứu', 'Định giá', 'S22M']
                            },
                            {
                                title: 'Thông Tin Thêm',
                                links: ['Insight Và Option', 'Bài viết Nghiên cứu', 'Trợ năng', 'Bảo mật Và Cookies', 'Quản lý Cookies', 'Sơ đồ trang', 'Điều khoản Và Điều kiện'],
                                secondaryTitle: 'Liên Hệ',
                                secondaryLinks: ['Tuyển dụng tại Savills', 'Tìm văn phòng Savills', 'Tìm nhân viên Savills']
                            }
                        ]
                    },
                    //modal
                    agendaModal: {
                        title: 'Chương Trình',
                        items: {
                            hcm: [
                                { time: '8:30 - 9:00', topic: 'Đón khách và Check-in' },
                                { time: '9:00 - 9:15', topic: 'Phát biểu khai mạc' },
                                { time: '9:15 - 10:00', topic: 'Thị trường BĐS TP.HCM Nửa đầu năm 2025' },
                                { time: '10:00 - 10:45', topic: 'Cơ hội đầu tư tại khu vực phía Nam' },
                                { time: '10:45 - 11:00', topic: 'Hỏi đáp và Giao lưu' },
                            ],
                            hanoi: [
                                { time: '9:00 - 9:30', topic: 'Đón khách và Check-in' },
                                { time: '9:30 - 9:40', topic: 'Phát biểu khai mạc' },
                                { time: '9:40 - 9:50', topic: 'Cập nhật thị trường BĐS công nghiệp Nửa đầu năm 2025' },
                                { time: '9:50 - 10:10', topic: 'Cập nhật thị trường văn phòng Hà Nội và giới thiệu Oriental Square' },
                                { time: '10:10 - 11:00', topic: 'Tham quan thực tế' },
                            ]
                        }
                    }
                }
            }
        }
    });

export default i18n;