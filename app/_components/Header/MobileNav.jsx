import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

/**
 * MobileNav — Dropdown menu shown below header on mobile.
 *
 * @param {Array}    menuItems - Array of { id, name, path }
 * @param {function} onClose   - Callback when an item is tapped
 */
function MobileNav({ menuItems, onClose }) {
    return (
        <div className='absolute top-full left-0 right-0 bg-white border-t shadow-lg z-50 md:hidden'>
            <ul className='flex flex-col p-4 gap-1'>
                {menuItems.map((item) => (
                    <Link href={item.path} key={item.id} onClick={onClose}>
                        <li
                            className='p-3 hover:bg-gray-50 rounded-lg
                cursor-pointer transition-all ease-in-out text-sm font-semibold tracking-wide'
                            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                        >
                            {item.name}
                        </li>
                    </Link>
                ))}
                <li className='p-3 mt-2'>
                    <Link href='/search/General Physician' onClick={onClose}>
                        <Button className='w-full'>Get Started</Button>
                    </Link>
                </li>
            </ul>
        </div>
    );
}

export default MobileNav;
