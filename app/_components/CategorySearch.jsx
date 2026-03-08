"use client"
import Image from 'next/image';
import React from 'react';

/**
 * CategorySearch — Search bar + category grid on the home page.
 */
function CategorySearch() {
  return (
    <div className='mb-10 items-center px-4 sm:px-5 flex flex-col gap-2'>
      <h2 className='font-bold text-3xl sm:text-5xl tracking-wide text-center'>
        Flexible ways to <span className='text-primary'>heal</span>
      </h2>
      <h2 
        className='text-slate-600 text-2xl sm:text-3xl text-center max-w-3xl mt-4 font-medium leading-relaxed'
        style={{ fontFamily: 'var(--font-caveat)' }}
      >
        We understand everyone's journey is unique. Select the session type that matches your comfort level and schedule.
      </h2>
      <div className='mt-8 w-full flex justify-center'>
        <Image
          src='/banner/banner2.svg'
          alt='Session types illustration'
          width={900}
          height={500}
          className='w-full max-w-4xl h-auto object-contain'
          priority
        />
      </div>
    </div>
  );
}

export default CategorySearch;