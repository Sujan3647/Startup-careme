/**
 * Generates an array of time slot objects for appointment booking.
 * Morning: 10:00 AM – 12:30 PM, Afternoon: 1:00 PM – 6:30 PM
 */
export function generateTimeSlots() {
    const timeList = [];

    // Morning slots (10 AM - 12:30 PM)
    for (let i = 10; i <= 12; i++) {
        timeList.push({ time: `${i}:00 AM` });
        timeList.push({ time: `${i}:30 AM` });
    }

    // Afternoon slots (1 PM - 6:30 PM)
    for (let i = 1; i <= 6; i++) {
        timeList.push({ time: `${i}:00 PM` });
        timeList.push({ time: `${i}:30 PM` });
    }

    return timeList;
}

/**
 * Returns true if the given day is in the past (should be disabled in calendar).
 */
export function isPastDay(day) {
    return day <= new Date();
}
