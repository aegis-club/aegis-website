import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useMobileMenu = () => {
    const location = useLocation();

    useEffect(() => {
        const handleMenuToggle = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Only toggle if clicking the menu button area, not the status board
            if (target.closest('.corner-tr') && !target.closest('.status-block') && !target.closest('.corner-menu')) {
                const menu = document.querySelector('.corner-menu');
                if (menu && window.innerWidth <= 768) {
                    menu.classList.toggle('mobile-open');
                }
            }
        };

        const cornerTr = document.querySelector('.corner-tr');
        if (cornerTr) {
            cornerTr.addEventListener('click', handleMenuToggle as EventListener);
        }

        return () => {
            if (cornerTr) {
                cornerTr.removeEventListener('click', handleMenuToggle as EventListener);
            }
        };
    }, []);

    // Close menu on route change
    useEffect(() => {
        const menu = document.querySelector('.corner-menu');
        if (menu) {
            menu.classList.remove('mobile-open');
        }
    }, [location]);
};
