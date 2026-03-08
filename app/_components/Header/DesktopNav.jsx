import Link from 'next/link';
import React from 'react';

/**
 * DesktopNav — Desktop navigation links (hidden on mobile).
 *
 * @param {Array} menuItems - Array of { id, name, path }
 */
function DesktopNav({ menuItems }) {
    return (
        <ul className='md:flex gap-10 lg:gap-14 hidden items-center'>
            {menuItems.map((item) => (
                <Link href={item.path} key={item.id}>
                    <li
                        className='hover:text-primary cursor-pointer
              hover:scale-105 transition-all duration-300 ease-in-out
              text-lg lg:text-xl font-semibold tracking-wide text-slate-800 hover:opacity-90'
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
                    >
                        {item.name}
                    </li>
                </Link>
            ))}
        </ul>
    );
}

export default DesktopNav;
