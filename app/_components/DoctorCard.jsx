import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

/**
 * DoctorCard — Reusable card for displaying a doctor.
 *
 * @param {object}  doctor  - Doctor data object
 * @param {'card'|'compact'} variant - Display mode
 *   - 'card'    → Full card with image, used in DoctorList (default)
 *   - 'compact' → Inline row with avatar, used in DoctorSuggestionList
 */
function DoctorCard({ doctor, variant = 'card' }) {
    if (variant === 'compact') {
        return (
            <Link
                href={'/details/' + doctor.id}
                className='mb-4 p-3 shadow-sm w-full cursor-pointer
          hover:bg-slate-100 rounded-lg flex items-center gap-3'
            >
                <Image
                    src={doctor.image}
                    width={70}
                    height={70}
                    alt={doctor.Name}
                    className='w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] rounded-full object-cover'
                />
                <div className='mt-1 flex-col flex gap-1 items-baseline'>
                    <h2 className='text-[10px] bg-blue-100 p-1 rounded-full px-2 text-primary'>
                        {doctor.categories?.Name}
                    </h2>
                    <h2 className='font-medium text-xs sm:text-sm'>{doctor.Name}</h2>
                    <h2 className='text-primary text-xs flex gap-2'>
                        {doctor.Year_of_Experience}
                    </h2>
                </div>
            </Link>
        );
    }

    // Default: full card variant
    return (
        <div
            className='border-[1px] rounded-lg p-3
        cursor-pointer hover:border-primary
        hover:shadow-sm transition-all ease-in-out'
        >
            <Image
                src={doctor.image}
                alt={doctor.Name}
                width={500}
                height={200}
                className='h-[180px] sm:h-[200px] w-full object-cover rounded-lg'
            />
            <div className='mt-3 items-baseline flex flex-col gap-1'>
                <h2 className='text-[10px] bg-blue-100 p-1 rounded-full px-2 text-primary'>
                    {doctor.categories?.Name}
                </h2>
                <h2 className='font-bold text-sm sm:text-base'>{doctor.Name}</h2>
                <h2 className='text-primary text-xs sm:text-sm'>
                    {doctor.Year_of_Experience}
                </h2>
                <h2 className='text-gray-500 text-xs sm:text-sm'>{doctor.Address}</h2>
                <Link href={'/details/' + doctor.id} className='w-full'>
                    <h2
                        className='p-2 px-3 border-[1px] border-primary
              text-primary rounded-full w-full text-center
              text-[11px] mt-2 cursor-pointer
              hover:bg-primary hover:text-white transition-colors'
                    >
                        Book Now
                    </h2>
                </Link>
            </div>
        </div>
    );
}

export default DoctorCard;
