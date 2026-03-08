import React, { useState } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import GlobalApi from '@/app/_services/GlobalApi';
import { toast } from 'sonner';
import { generateTimeSlots, isPastDay } from '@/app/_constants/timeSlots';
import TimeSlotPicker from './TimeSlotPicker';

/**
 * BookAppointment — Dialog for booking an appointment with a doctor.
 *
 * @param {object} doctor - Doctor data object
 */
function BookAppointment({ doctor }) {
  const [date, setDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState();
  const [note, setNote] = useState('');

  const timeSlots = generateTimeSlots();

  const saveBooking = () => {
    const data = {
      data: {
        UserName: 'Demo User',
        Email: 'demo@example.com',
        Time: selectedTimeSlot,
        Date: date,
        doctor: doctor.id,
        Note: note,
      },
    };
    GlobalApi.bookAppointment(data).then((resp) => {
      if (resp) {
        toast("Booking Confirmed! ✅");
      }
    });
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button className="mt-3 rounded-full">Book Appointment</Button>
      </DialogTrigger>
      <DialogContent className="max-w-[95vw] sm:max-w-lg md:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book Appointment</DialogTitle>
          <DialogDescription>
            <div>
              <div className='grid grid-cols-1 md:grid-cols-2 mt-5 gap-4'>
                {/* Calendar */}
                <div className='flex flex-col gap-3 items-baseline'>
                  <h2 className='flex gap-2 items-center'>
                    <CalendarDays className='text-primary h-5 w-5' />
                    Select Date
                  </h2>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={isPastDay}
                    className="rounded-md border"
                  />
                </div>

                {/* Time Slots */}
                <TimeSlotPicker
                  timeSlots={timeSlots}
                  selectedTimeSlot={selectedTimeSlot}
                  onSelect={setSelectedTimeSlot}
                />
              </div>

              <Textarea
                className="mt-3"
                placeholder="Note"
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-end gap-2">
          <DialogClose asChild>
            <>
              <Button
                type="button"
                className="text-red-500 border-red-500"
                variant="outline"
              >
                Close
              </Button>
              <Button
                type="button"
                disabled={!(date && selectedTimeSlot)}
                onClick={() => saveBooking()}
              >
                Submit
              </Button>
            </>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default BookAppointment;