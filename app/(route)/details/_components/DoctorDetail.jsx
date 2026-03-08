import { GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import BookAppointment from './BookAppointment';
import SocialLinks from './SocialLinks';
import { socialMediaLinks } from '@/app/_data/navigation';

/**
 * DoctorDetail — Full detail view of a single doctor.
 *
 * @param {object} doctor - Doctor data object
 */
function DoctorDetail({ doctor }) {
    return (
        <>
            <div className='grid grid-cols-1 md:grid-cols-3 border-[1px] p-4 sm:p-5 mt-5 rounded-lg gap-4'>
                {/* Doctor Image */}
                <div>
                    <Image
                        src={doctor.image}
                        width={200}
                        height={200}
                        alt={doctor.Name}
                        className='rounded-lg w-full h-[220px] sm:h-[280px] object-cover'
                    />
                </div>

                {/* Doctor Info */}
                <div className='col-span-1 md:col-span-2 mt-2 md:mt-0 flex md:px-10 flex-col gap-3 items-baseline'>
                    <h2 className='font-bold text-xl sm:text-2xl'>{doctor.Name}</h2>
                    <h2 className='flex gap-2 text-gray-500 text-sm md:text-md'>
                        <GraduationCap />
                        <span>{doctor.Year_of_Experience}</span>
                    </h2>
                    <h2 className='text-sm md:text-md flex gap-2 text-gray-500'>
                        <MapPin />
                        <span>{doctor.Address}</span>
                    </h2>
                    <h2 className='text-[10px] bg-blue-100 p-1 rounded-full px-2 text-primary'>
                        {doctor.categories?.Name}
                    </h2>

                    <SocialLinks links={socialMediaLinks} />
                    <BookAppointment doctor={doctor} />
                </div>
            </div>

            {/* About section */}
            <div className='p-3 border-[1px] rounded-lg mt-5'>
                <h2 className='font-bold text-lg sm:text-[20px]'>About Me</h2>
                <p className='text-gray-500 tracking-wide mt-2 text-sm sm:text-base'>
                    {doctor.About}
                </p>
            </div>
        </>
    );
}

export default DoctorDetail;