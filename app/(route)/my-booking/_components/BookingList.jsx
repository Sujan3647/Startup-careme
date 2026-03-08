import GlobalApi from '@/app/_services/GlobalApi';
import { toast } from 'sonner';
import React from 'react';
import BookingCard from './BookingCard';

/**
 * BookingList — Renders a list of booking cards (upcoming or expired).
 *
 * @param {Array}    bookingList  - Array of booking objects
 * @param {boolean}  expired      - Whether these are past bookings
 * @param {function} updateRecord - Callback to refresh data after deletion
 */
function BookingList({ bookingList, expired, updateRecord }) {
  const onDeleteBooking = (item) => {
    GlobalApi.deleteBooking(item.id).then((resp) => {
      if (resp) {
        toast('Booking Deleted Successfully!');
        updateRecord();
      }
    });
  };

  return (
    <div>
      {bookingList.length > 0 ? (
        bookingList.map((item) => (
          <BookingCard
            key={item.id}
            booking={item}
            expired={expired}
            onDelete={onDeleteBooking}
          />
        ))
      ) : (
        <div className='flex items-center justify-center h-[150px] w-full bg-slate-50 rounded-lg border border-dashed border-gray-300'>
          <p className='text-gray-400'>No bookings found</p>
        </div>
      )}
    </div>
  );
}

export default BookingList;