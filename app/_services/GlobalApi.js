/**
 * GlobalApi — Service layer for data access
 *
 * All functions return Promises to maintain a consistent async interface.
 * When connecting to a real backend, replace the Promise.resolve() calls
 * with actual API requests (e.g., fetch or axios).
 */

import { doctors } from '@/app/_data/doctors';
import { categories } from '@/app/_data/categories';
import { bookings } from '@/app/_data/bookings';

const getCategory = () =>
    Promise.resolve({ data: categories });

const getDoctorList = () =>
    Promise.resolve({ data: doctors });

const getDoctorByCategory = (category) =>
    Promise.resolve({
        data: doctors.filter(
            (d) => d.categories.Name.toLowerCase() === category.toLowerCase()
        ),
    });

const getDoctorById = (id) =>
    Promise.resolve({
        data: doctors.find((d) => d.id === Number(id)) || doctors[0],
    });

const bookAppointment = (data) =>
    Promise.resolve({ data: { id: Date.now(), ...data } });

const getUserBookingList = (userEmail) =>
    Promise.resolve({ data: bookings });

const deleteBooking = (id) =>
    Promise.resolve({ data: { id } });

export default {
    getCategory,
    getDoctorList,
    getDoctorByCategory,
    getDoctorById,
    bookAppointment,
    getUserBookingList,
    deleteBooking,
};
