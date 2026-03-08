"use client"
import GlobalApi from '@/app/_services/GlobalApi'
import React, { useEffect, useState } from 'react'
import DoctorDetail from '../_components/DoctorDetail';
import DoctorSuggestionList from '../_components/DoctorSuggestionList';

function Details({ params }) {
  const [doctor, setDoctor] = useState();

  useEffect(() => {
    getDoctorById();
  }, []);

  const getDoctorById = () => {
    GlobalApi.getDoctorById(params.recordId).then((resp) => {
      setDoctor(resp.data);
    });
  };

  return (
    <div className='p-4 sm:p-5 md:px-10'>
      <h2 className='font-bold text-xl sm:text-[22px]'>Details</h2>

      <div className='grid grid-cols-1 lg:grid-cols-4 gap-4'>
        {/* Doctor Detail */}
        <div className='col-span-1 lg:col-span-3'>
          {doctor && <DoctorDetail doctor={doctor} />}
        </div>
        {/* Doctor Suggestions */}
        <div className='col-span-1'>
          <DoctorSuggestionList />
        </div>
      </div>
    </div>
  );
}

export default Details;