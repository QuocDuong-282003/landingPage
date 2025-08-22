// src/hooks/useScrollAnimate.js
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// QUAN TRỌNG: Đăng ký plugin ScrollTrigger với GSAP
gsap.registerPlugin(ScrollTrigger);

const useScrollAnimate = (ref) => {
    useEffect(() => {
        // Timeout nhỏ để đảm bảo DOM đã render hoàn toàn trước khi GSAP chạy
        const timeoutId = setTimeout(() => {
            const element = ref.current;
            if (element) {
                // Log ra console để bạn kiểm tra xem hook có đang nhắm đúng phần tử không
                console.log('Animating element:', element);

                gsap.from(element, {
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 85%', // Kích hoạt khi đỉnh của phần tử cách đỉnh viewport 85%
                        toggleActions: 'play none none none', // Chỉ chạy 1 lần khi cuộn xuống
                        // once: true // Một cách khác để đảm bảo chạy 1 lần
                    },
                });
            }
        }, 100); // 100ms delay

        return () => clearTimeout(timeoutId); // Dọn dẹp timeout

    }, [ref]);
};

export default useScrollAnimate;