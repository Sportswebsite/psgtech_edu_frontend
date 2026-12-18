import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const BacktoTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

  return (
    <div className={`fixed bottom-4 right-4 z-50 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-opacity duration-300`} >
        <button onClick={scrollToTop} className="bg-[#0d4c7d] text-white hover:bg-[#062844] focus:outline-none focus:ring-2 focus:ring-blue-900 focus:ring-opacity-50">
            <ChevronUp size={24} />
        </button>
    </div>
  )
}

export default BacktoTop