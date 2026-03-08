/**
 * Mock booking data
 * In production, this would come from a database or API.
 */
export const bookings = [
    {
        id: 1,
        UserName: 'Demo User',
        Email: 'demo@example.com',
        Date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        Time: '10:00 AM',
        Note: 'Regular checkup',
        doctor: {
            Name: 'Dr. Sarah Johnson',
            Address: '123 Health Ave, New York, NY',
            image: '/doctors.jpg',
        },
    },
    {
        id: 2,
        UserName: 'Demo User',
        Email: 'demo@example.com',
        Date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        Time: '2:00 PM',
        Note: 'Dental cleaning',
        doctor: {
            Name: 'Dr. Michael Chen',
            Address: '456 Dental Blvd, Los Angeles, CA',
            image: '/doctors.jpg',
        },
    },
    {
        id: 3,
        UserName: 'Demo User',
        Email: 'demo@example.com',
        Date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        Time: '11:30 AM',
        Note: 'Follow-up visit',
        doctor: {
            Name: 'Dr. Emily Williams',
            Address: '789 Heart Lane, Chicago, IL',
            image: '/doctors.jpg',
        },
    },
];
