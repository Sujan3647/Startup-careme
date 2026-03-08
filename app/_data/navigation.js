/**
 * Navigation & social media configuration
 * Centralized so Header, Footer, and DoctorDetail all reference the same source.
 */

export const menuItems = [
    { id: 1, name: 'Home', path: '/' },
    { id: 2, name: 'Explore', path: '/search/General Physician' },
    { id: 3, name: 'My Booking', path: '/my-booking' },
];

export const socialMediaLinks = [
    { id: 1, icon: '/youtube.png', url: '#', label: 'YouTube' },
    { id: 2, icon: '/linkedin.png', url: '#', label: 'LinkedIn' },
    { id: 3, icon: '/twitter.png', url: '#', label: 'Twitter' },
    { id: 4, icon: '/facebook.png', url: '#', label: 'Facebook' },
];
