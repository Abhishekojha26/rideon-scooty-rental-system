import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, CheckCircle } from 'lucide-react';
import { getBookings, updateBooking } from '../mock/data';
import { showToast } from '../utils/toast';

export const Payment = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const booking = getBookings().find(b => b.id === bookingId);

  if (!booking) return <div className="text-center py-12">Booking not found</div>;

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      updateBooking(bookingId!, { paymentStatus: 'paid' });
      setProcessing(false);
      setSuccess(true);
      showToast('Payment successful!', 'success');
      setTimeout(() => navigate('/bookings'), 2000);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="bg-white dark:bg-gray-800 p-12 rounded-2xl shadow-2xl text-center max-w-md">
          <CheckCircle className="h-24 w-24 text-green-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Payment Successful!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">Your booking is confirmed. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">Complete Payment</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Booking Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Booking ID</span>
              <span className="font-semibold dark:text-white">{booking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Dates</span>
              <span className="font-semibold dark:text-white">{booking.startDate} to {booking.endDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Start Time</span>
              <span className="font-semibold dark:text-white">{booking.startTime}</span>
            </div>
            <div className="border-t dark:border-gray-700 pt-4 mt-4">
              <div className="flex justify-between text-xl">
                <span className="font-bold text-gray-900 dark:text-white">Total Amount</span>
                <span className="font-bold text-orange-600">₹{booking.totalAmount}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
          <div className="space-y-4">
            <div className="border-2 border-orange-600 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <CreditCard className="h-6 w-6 text-orange-600" />
                <span className="font-semibold text-gray-900 dark:text-white">UPI / Card / Net Banking</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Dummy payment gateway (Test mode)</p>
            </div>

            <button
              onClick={handlePayment}
              disabled={processing}
              className="w-full px-6 py-4 bg-orange-600 text-white text-lg font-semibold rounded-lg hover:bg-orange-700 disabled:bg-gray-400"
            >
              {processing ? 'Processing Payment...' : `Pay ₹${booking.totalAmount}`}
            </button>

            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              This is a dummy payment. No actual transaction will occur.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
