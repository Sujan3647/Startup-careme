import Link from 'next/link';
import React from 'react';

/**
 * CategoryCard — Renders a single category item with emoji icon.
 *
 * @param {object} category - The category object { Name, Icon }
 */
function CategoryCard({ category }) {
    return (
        <Link
            href={'/search/' + category.Name}
            className='flex flex-col text-center items-center
        p-3 sm:p-5 bg-blue-50 rounded-lg cursor-pointer
        gap-2 hover:scale-110 transition-all ease-in-out'
        >
            <span className='text-2xl sm:text-3xl'>{category.Icon}</span>
            <label className='text-blue-600 text-[11px] sm:text-sm'>
                {category.Name}
            </label>
        </Link>
    );
}

export default CategoryCard;
