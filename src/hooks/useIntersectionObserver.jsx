// useIntersectionObserver.js
import { useEffect, useState, useRef } from 'react';

// Hook này nhận vào các tùy chọn và trả về [ref, isVisible]
export const useIntersectionObserver = (options) => {
    // ref để gắn vào phần tử JSX cần theo dõi
    const containerRef = useRef(null);
    // state để cho biết phần tử có đang hiển thị không
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            // Khi phần tử lọt vào màn hình
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Ngừng theo dõi sau khi đã hiển thị để tiết kiệm tài nguyên
                observer.unobserve(entry.target);
            }
        }, options);

        const currentRef = containerRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        // Dọn dẹp khi component unmount
        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [containerRef, options]);

    return [containerRef, isVisible];
};