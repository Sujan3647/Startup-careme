"use client"
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { menuItems } from '@/app/_data/navigation';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';

/**
 * Header — Main site header with responsive navigation.
 * Composes DesktopNav (visible md+) and MobileNav (hamburger dropdown).
 */
function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className='flex items-center justify-between p-4 px-6 md:px-10 shadow-sm relative'>
            <div className='flex items-center'>
                <Image
                    src='/logos/caremelogo.svg'
                    alt='logo'
                    width={160}
                    height={70}
                    className='w-[130px] md:w-[160px]'
                />
            </div>

            {/* Desktop Navigation */}
            <div className='absolute left-1/2 -translate-x-1/2 hidden md:block'>
                <DesktopNav menuItems={menuItems} />
            </div>

            {/* Desktop CTA */}
            <div className='hidden md:block'>
                <Link href='/search/General Physician'>
                    <Button>Get Started</Button>
                </Link>
            </div>

            {/* Mobile hamburger toggle */}
            <button
                className='md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors'
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label='Toggle menu'
            >
                {mobileMenuOpen ? (
                    <X className='h-6 w-6' />
                ) : (
                    <Menu className='h-6 w-6' />
                )}
            </button>

            {/* Mobile dropdown */}
            {mobileMenuOpen && (
                <MobileNav
                    menuItems={menuItems}
                    onClose={() => setMobileMenuOpen(false)}
                />
            )}
        </div>
    );
}

export default Header;
