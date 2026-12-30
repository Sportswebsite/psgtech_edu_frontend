import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronUp } from 'lucide-react';

const BacktoTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { pathname, hash } = useLocation();

    // Automatically scroll when navigating to another page
    useEffect(() => {
        const scrollToPosition = () => {
            if (hash) {
                const element = document.querySelector(hash);

                if (element) {
                    element.scrollIntoView({
                        behavior: 'instant',
                        block: 'start'
                    });
                }
            } else {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'instant'
                });
            }
        };

        // Wait for the new page content to render
        requestAnimationFrame(scrollToPosition);

    }, [pathname, hash]);

    // Show/hide back-to-top button
    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', toggleVisibility);
        toggleVisibility();

        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div
            className={`fixed bottom-4 right-4 z-50 ${
                isVisible
                    ? 'opacity-100'
                    : 'opacity-0 pointer-events-none'
            } transition-opacity duration-300`}
        >
            <button
                onClick={scrollToTop}
                className="rounded-full bg-[#0d4c7d] p-3 text-white hover:bg-[#062844] focus:outline-none focus:ring-2 focus:ring-blue-900"
                aria-label="Back to top"
            >
                <ChevronUp size={24} />
            </button>
        </div>
    );
};

export default BacktoTop;
// import React, { useState, useEffect } from 'react';
// import { ChevronUp } from 'lucide-react';

// const BacktoTop = () => {
//     const [isVisible, setIsVisible] = useState(false);

//     const toggleVisibility = () => {
//         if (window.pageYOffset > 300) {
//             setIsVisible(true);
//         } else {
//             setIsVisible(false);
//         }
//     };

//     const scrollToTop = () => {
//         window.scrollTo({
//             top: 0,
//             behavior: 'smooth'
//         });
//     };

//     useEffect(() => {
//         window.addEventListener('scroll', toggleVisibility);
//         return () => {
//             window.removeEventListener('scroll', toggleVisibility);
//         };
//     }, []);

//   return (
//     <div className={`fixed bottom-4 right-4 z-50 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-opacity duration-300`} >
//         <button onClick={scrollToTop} className="bg-[#0d4c7d] text-white hover:bg-[#062844] focus:outline-none focus:ring-2 focus:ring-blue-900 focus:ring-opacity-50">
//             <ChevronUp size={24} />
//         </button>
//     </div>
//   )
// }

// export default BacktoTop