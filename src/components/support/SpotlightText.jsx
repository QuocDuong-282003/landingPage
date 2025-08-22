// --- START OF FILE SpotlightText.jsx (Kiểm tra lại) ---

import React from 'react';

const SpotlightText = ({ tag, children, ...rest }) => {
    const CustomTag = tag || 'div';

    if (typeof children !== 'string') {
        return <CustomTag {...rest}>{children}</CustomTag>;
    }

    const words = children.split(/(\s+)/);

    // Dòng <CustomTag {...rest}> này rất quan trọng, nó sẽ áp dụng className vào
    return (
        <CustomTag {...rest}>
            {words.map((word, index) => {
                if (word.trim().length > 0) {
                    return (
                        <span key={index} className="spotlight-word">
                            {word}
                        </span>
                    );
                }
                return word;
            })}
        </CustomTag>
    );
};

export default SpotlightText;