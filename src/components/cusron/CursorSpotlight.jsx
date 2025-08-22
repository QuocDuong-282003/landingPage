
// import React, { useRef, useEffect } from 'react';
// import './CursorSpotlight.css';

// const CursorSpotlight = () => {
//     const spotlightRef = useRef(null);

//     useEffect(() => {
//         const handleMouseMove = (event) => {
//             if (spotlightRef.current) {
//                 //  requestAnimationFrame để tối ưu hóa việc cập nhật vị trí
//                 window.requestAnimationFrame(() => {
//                     spotlightRef.current.style.left = `${event.clientX}px`;
//                     spotlightRef.current.style.top = `${event.clientY}px`;
//                 });
//             }
//         };

//         window.addEventListener('mousemove', handleMouseMove);

//         return () => {
//             window.removeEventListener('mousemove', handleMouseMove);
//         };
//     }, []);

//     return <div className="spotlight" ref={spotlightRef}></div>;
// };

// export default CursorSpotlight;
// import React, { useRef, useEffect } from 'react';
// import './CursorSpotlight.css';

// const CursorSpotlight = () => {
//     const spotlightRef = useRef(null);
//     let lastHoveredElement = null;

//     useEffect(() => {
//         // Selector cho TẤT CẢ các thẻ văn bản có thể có hiệu ứng
//         const targetSelectors = 'h1, h2, h3, h4, p, li, a, button, span';

//         const handleMouseMove = (event) => {
//             const { clientX, clientY } = event;

//             // Di chuyển vầng sáng
//             if (spotlightRef.current) {
//                 spotlightRef.current.style.left = `${clientX}px`;
//                 spotlightRef.current.style.top = `${clientY}px`;
//             }

//             // Lấy phần tử nằm ngay dưới con trỏ chuột
//             const elementUnderCursor = document.elementFromPoint(clientX, clientY);

//             // Kiểm tra xem phần tử đó có phải là một trong các target của chúng ta không
//             const interactiveElement = elementUnderCursor ? elementUnderCursor.closest(targetSelectors) : null;

//             if (interactiveElement) {
//                 if (interactiveElement !== lastHoveredElement) {
//                     // Xóa class khỏi phần tử cũ (nếu có)
//                     if (lastHoveredElement) {
//                         lastHoveredElement.classList.remove('spotlight-hovered-text');
//                     }
//                     // Thêm class vào phần tử mới và lưu lại
//                     interactiveElement.classList.add('spotlight-hovered-text');
//                     lastHoveredElement = interactiveElement;
//                 }
//             } else {
//                 // Nếu không hover trên bất kỳ target nào
//                 // Xóa class khỏi phần tử cũ (nếu có)
//                 if (lastHoveredElement) {
//                     lastHoveredElement.classList.remove('spotlight-hovered-text');
//                     lastHoveredElement = null;
//                 }
//             }
//         };

//         window.addEventListener('mousemove', handleMouseMove);

//         return () => {
//             window.removeEventListener('mousemove', handleMouseMove);
//             if (lastHoveredElement) {
//                 lastHoveredElement.classList.remove('spotlight-hovered-text');
//             }
//         };
//     }, []);

//     return <div className="spotlight" ref={spotlightRef}></div>;
// };

// export default CursorSpotlight;

// --- START OF FILE CursorSpotlight.jsx ---

import React, { useRef, useEffect } from 'react';
import './CursorSpotlight.css';

const CursorSpotlight = () => {
    const spotlightRef = useRef(null);
    let lastHoveredWord = null;

    useEffect(() => {
        const handleMouseMove = (event) => {
            const { clientX, clientY } = event;

            if (spotlightRef.current) {
                requestAnimationFrame(() => {
                    spotlightRef.current.style.left = `${clientX}px`;
                    spotlightRef.current.style.top = `${clientY}px`;
                });
            }

            const elementUnderCursor = document.elementFromPoint(clientX, clientY);
            const wordElement = elementUnderCursor && elementUnderCursor.classList.contains('spotlight-word')
                ? elementUnderCursor : null;

            if (wordElement) {
                if (wordElement !== lastHoveredWord) {
                    if (lastHoveredWord) {
                        lastHoveredWord.classList.remove('spotlight-hovered-text-word');
                    }
                    wordElement.classList.add('spotlight-hovered-text-word');
                    lastHoveredWord = wordElement;
                }
            } else {
                if (lastHoveredWord) {
                    lastHoveredWord.classList.remove('spotlight-hovered-text-word');
                    lastHoveredWord = null;
                }
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (lastHoveredWord) {
                lastHoveredWord.classList.remove('spotlight-hovered-text-word');
            }
        };
    }, []);

    return <div className="spotlight" ref={spotlightRef}></div>;
};

export default CursorSpotlight;