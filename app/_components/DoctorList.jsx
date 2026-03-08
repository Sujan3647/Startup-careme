import React from 'react';
import DoctorCard from './DoctorCard';
import SkeletonCard from './SkeletonCard';

/**
 * DoctorList — Grid of doctor cards on the home page.
 *
 * @param {Array}  doctorList - Array of doctor objects
 * @param {string} heading    - Section heading text
 */
function DoctorList({ doctorList, heading = 'Popular Doctors' }) {
    return (
        <div className='mb-10 px-4 sm:px-8'>
            <h2 className='font-bold text-xl'>{heading}</h2>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-7 mt-4'>
                {doctorList.length > 0
                    ? doctorList.map((doctor) => (
                        <DoctorCard key={doctor.id} doctor={doctor} />
                    ))
                    : <SkeletonCard variant='card' count={6} />}
            </div>
        </div>
    );
}

export default DoctorList;