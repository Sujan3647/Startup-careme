import { Clock } from 'lucide-react';
import React from 'react';

/**
 * TimeSlotPicker — Grid of selectable time slots.
 *
 * @param {Array}    timeSlots        - Array of { time: string }
 * @param {string}   selectedTimeSlot - Currently selected time string
 * @param {function} onSelect         - Callback when a slot is clicked
 */
function TimeSlotPicker({ timeSlots, selectedTimeSlot, onSelect }) {
    return (
        <div className='mt-3 md:mt-0'>
            <h2 className='flex gap-2 items-center mb-3'>
                <Clock className='text-primary h-5 w-5' />
                Select Time Slot
            </h2>
            <div className='grid grid-cols-3 gap-2 border rounded-lg p-3 sm:p-5'>
                {timeSlots?.map((item, index) => (
                    <h2
                        key={index}
                        onClick={() => onSelect(item.time)}
                        className={`p-1.5 sm:p-2 border cursor-pointer
              text-center hover:bg-primary hover:text-white
              rounded-full text-xs sm:text-sm transition-colors
              ${item.time === selectedTimeSlot ? 'bg-primary text-white' : ''}`}
                    >
                        {item.time}
                    </h2>
                ))}
            </div>
        </div>
    );
}

export default TimeSlotPicker;
