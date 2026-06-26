import { getUserBookings, cancelBooking, getScooty } from '../mock/data';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, IndianRupee, XCircle } from 'lucide-react';
import { showToast } from '../utils/toast';
import { useState } from 'react';

export const Bookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState(getUserBookings(user?.id || ''));

  const handleCancel = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      setBookings(getUserBookings(user?.id || ''));
      showToast('Booking cancelled', 'success');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-500 dark:text-gray-400">No bookings yet</p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map(booking => {
              const scooty = getScooty(booking.scootyId);
              return (
                <div key={booking.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <img src={scooty?.image} alt={scooty?.name} className="w-full md:w-48 h-48 object-cover" />

                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{scooty?.name}</h3>
                          <p className="text-gray-600 dark:text-gray-300">{scooty?.location}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                          {booking.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-5 w-5 text-orange-600" />
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Dates</p>
                            <p className="font-medium dark:text-white">{booking.startDate} to {booking.endDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-5 w-5 text-orange-600" />
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Start Time</p>
                            <p className="font-medium dark:text-white">{booking.startTime}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <IndianRupee className="h-5 w-5 text-orange-600" />
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Total Amount</p>
                            <p className="font-medium dark:text-white">₹{booking.totalAmount}</p>
                          </div>
                        </div>
                      </div>

                      {booking.status === 'pending' && (
                        <button
                          onClick={() => handleCancel(booking.id)}
                          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                          <XCircle className="h-4 w-4" />
                          <span>Cancel Booking</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
