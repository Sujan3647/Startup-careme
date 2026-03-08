import { Calendar, Clock, MapPin } from 'lucide-react';
import moment from 'moment';
import Image from 'next/image';
import React from 'react';
import CancelAppointment from './CancelAppointment';

/**
 * BookingCard — Single booking item display.
 *
 * @param {object}   booking   - Booking data object
 * @param {boolean}  expired   - Whether this booking is past
 * @param {function} onDelete  - Callback to cancel this booking
 */
function BookingCard({ booking, expired, onDelete }) {
    return (
        <div className='flex flex-col sm:flex-row gap-4 items-start sm:items-center border p-4 sm:p-5 m-2 sm:m-3 rounded-lg'>
            <Image
                src={booking.doctor?.image}
                className='rounded-full h-[60px] w-[60px] sm:h-[70px] sm:w-[70px] object-cover'
                width={70}
                height={70}
                alt={booking.doctor?.Name || 'doctor'}
            />
            <div className='flex flex-col gap-2 w-full'>
                <h2 className='font-bold text-base sm:text-[18px] items-center flex justify-between flex-wrap gap-2'>
                    {booking.doctor?.Name}
                    {!expired && (
                        <CancelAppointment onContinueClick={() => onDelete(booking)} />
                    )}
                </h2>
                <h2 className='flex gap-2 text-gray-500 text-sm'>
                    <MapPin className='text-primary h-5 w-5 flex-shrink-0' />
                    {booking.doctor?.Address}
                </h2>
                <h2 className='flex gap-2 text-sm'>
                    <Calendar className='text-primary h-5 w-5 flex-shrink-0' />
                    Appointment On: {moment(booking.Date).format('DD-MMM-YYYY')}
                </h2>
                <h2 className='flex gap-2 text-sm'>
                    <Clock className='text-primary h-5 w-5 flex-shrink-0' />
                    At Time: {booking.Time}
                </h2>
            </div>
        </div>
    );
}

export default BookingCard;
