// Testimonials.jsx (Hoàn chỉnh)
import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next'; // NOTE 1: Import hook
import TestimonialCard, { cardVariants } from './TestimonialCard';
import './Testimonials.css';
import SpotlightText from '../components/support/SpotlightText';

// NOTE 2: Xóa mảng testimonialsData tĩnh ở đây. Dữ liệu giờ sẽ được quản lý bởi i18n.js.

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        }
    }
};

const titleVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Testimonials = () => {
    // NOTE 3: Khởi tạo hook `t`.
    const { t } = useTranslation();

    // NOTE 4: Lấy mảng dữ liệu đã được dịch từ file i18n.js.
    // Framer Motion sẽ tự động chạy lại animation khi mảng này thay đổi theo ngôn ngữ.
    const translatedTestimonials = t('testimonials.items', { returnObjects: true });

    return (
        <motion.section
            className="testimonials-section"
            id="testimonials"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="container">
                <motion.h2 className="section-title" variants={titleVariants}>
                    <SpotlightText tag="span">
                        {t('testimonials.title')}
                    </SpotlightText>
                </motion.h2>

                <motion.div
                    className="testimonials-grid"
                    variants={containerVariants}
                >
                    {/* NOTE 5: Lặp qua mảng dữ liệu đã được dịch */}
                    {translatedTestimonials.map((item, index) => (
                        <TestimonialCard key={index} item={item} />
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Testimonials;



// import React from 'react';
// import { motion } from 'framer-motion';
// import TestimonialCard, { cardVariants } from './TestimonialCard';
// import './Testimonials.css';
// import SpotlightText from '../components/support/SpotlightText'; // <-- THÊM IMPORT

// const testimonialsData = [
//     { quote: "Savills Industrial did an excellent job, helping us find the perfect premises quickly.", company: "TRIAC COMPOSITES (Australia)" },
//     { quote: "Thanks to their expertise we built the plant in record time. Highly recommended.", company: "HZO (US)" },
//     { quote: "Savills Industrial's efficient and professional support exceeded all our expectations.", company: "MEDTRONIC VIETNAM (US)" }
// ];

// const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//         opacity: 1,
//         transition: {
//             staggerChildren: 0.3,
//         }
//     }
// };

// const titleVariants = {
//     hidden: { opacity: 0, y: -50 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
// };

// const Testimonials = () => {
//     return (
//         <motion.section
//             className="testimonials-section"
//             id="testimonials"
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//         >
//             <div className="container">
//                 <motion.h2 className="section-title" variants={titleVariants}>
//                     {/* BỌC TIÊU ĐỀ BẰNG SpotlightText */}
//                     <SpotlightText tag="span">
//                         What Our Customers Say About Us
//                     </SpotlightText>
//                 </motion.h2>

//                 <motion.div
//                     className="testimonials-grid"
//                     variants={containerVariants}
//                 >
//                     {testimonialsData.map((item, index) => (
//                         <TestimonialCard key={index} item={item} />
//                     ))}
//                 </motion.div>
//             </div>
//         </motion.section>
//     );
// };

// export default Testimonials;