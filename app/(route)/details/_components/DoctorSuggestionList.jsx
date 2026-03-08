"use client"
import GlobalApi from '@/app/_services/GlobalApi';
import DoctorCard from '@/app/_components/DoctorCard';
import React, { useEffect, useState } from 'react';

/**
 * DoctorSuggestionList — Sidebar showing suggested doctors.
 * Reuses the DoctorCard 'compact' variant for consistent styling.
 */
function DoctorSuggestionList() {
  const [doctorList, setDoctorList] = useState([]);

  useEffect(() => {
    GlobalApi.getDoctorList().then((resp) => {
      setDoctorList(resp.data);
    });
  }, []);

  return (
    <div className='p-4 border-[1px] mt-5 lg:ml-5 rounded-lg'>
      <h2 className='mb-3 font-bold'>Suggestions</h2>

      {doctorList.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} variant='compact' />
      ))}
    </div>
  );
}

export default DoctorSuggestionList;