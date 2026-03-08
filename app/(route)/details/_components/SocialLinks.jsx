import Image from 'next/image';
import React from 'react';

/**
 * SocialLinks — Renders a row of social media icons.
 *
 * @param {Array} links - Array of { id, icon, url, label }
 */
function SocialLinks({ links }) {
    return (
        <div className='flex gap-3'>
            {links.map((item) => (
                <a
                    key={item.id}
                    href={item.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={item.label}
                >
                    <Image
                        src={item.icon}
                        width={30}
                        height={30}
                        alt={item.label}
                    />
                </a>
            ))}
        </div>
    );
}

export default SocialLinks;
