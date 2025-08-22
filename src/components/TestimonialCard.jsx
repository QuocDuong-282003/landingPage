import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

// Biến thể cho hiệu ứng xuất hiện lật vào
export const cardVariants = {
    hidden: { opacity: 0, rotateY: -90, transition: { duration: 0.5 } },
    visible: { opacity: 1, rotateY: 0, transition: { duration: 0.7 } }
};

const TestimonialCard = ({ item }) => {
    const cardRef = useRef(null);

    // Sử dụng useMotionValue để theo dõi vị trí chuột
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Sử dụng useSpring để tạo hiệu ứng chuyển động mượt mà
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    // Transform giá trị chuột thành độ xoay
    // Khi chuột ở giữa, rotate = 0. Khi ở cạnh, rotate = 15 độ
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

    // Transform giá trị chuột để di chuyển vầng sáng
    const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ['-100%', '100%']);
    const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ['-100%', '100%']);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        // Tính toán vị trí chuột từ -0.5 đến 0.5
        const mouseX = (e.clientX - left) / width - 0.5;
        const mouseY = (e.clientY - top) / height - 0.5;
        x.set(mouseX);
        y.set(mouseY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            className="testimonial-card-3d"
            variants={cardVariants}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d', // Bật không gian 3D
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="card-content">
                <p className="quote">"{item.quote}"</p>
                <p className="company">- {item.company}</p>
            </div>
            {/* Vầng sáng di chuyển theo chuột */}
            <motion.div
                className="card-glow"
                style={{
                    x: glowX,
                    y: glowY,
                    transform: 'translate(-50%, -50%)',
                }}
            />
        </motion.div>
    );
};

export default TestimonialCard;