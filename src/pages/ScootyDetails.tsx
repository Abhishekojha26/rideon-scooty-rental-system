import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Fuel, Calendar, IndianRupee, X } from 'lucide-react';
import { getScooty, addBooking } from '../mock/data';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../utils/toast';

export const ScootyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const scooty = getScooty(id!);
  const [showModal, setShowModal] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('10:00');

  if (!scooty) return <div className="text-center py-12">Scooty not found</div>;

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const days = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return days * scooty.pricePerDay;
  };

  const handleBooking = () => {
    if (!user) {
      showToast('Please login to book', 'error');
      navigate('/login');
      return;
    }
    if (!startDate || !endDate) {
      showToast('Please select dates', 'error');
      return;
    }

    const newBooking = {
      id: `b${Date.now()}`,
      userId: user.id,
      scootyId: scooty.id,
      startDate,
      endDate,
      startTime,
      totalAmount: calculateTotal(),
      status: 'pending' as const,
      paymentStatus: 'pending' as const,
    };

    addBooking(newBooking);
    showToast('Booking created! Proceed to payment', 'success');
    navigate(`/payment/${newBooking.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8">
            <img src={scooty.image} alt={scooty.name} className="w-full h-96 object-cover" />

            <div className="p-8">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{scooty.name}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">{scooty.model}</p>

              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-orange-600" />
                  <span className="text-gray-700 dark:text-gray-300">{scooty.location}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Fuel className="h-5 w-5 text-orange-600" />
                  <span className="text-gray-700 dark:text-gray-300">{scooty.fuelType} • {scooty.category}</span>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-gray-700 p-6 rounded-lg mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 dark:text-gray-300">Per Hour</span>
                  <span className="text-2xl font-bold text-orange-600">₹{scooty.pricePerHour}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300">Per Day</span>
                  <span className="text-3xl font-bold text-orange-600">₹{scooty.pricePerDay}</span>
                </div>
              </div>

              <button
                onClick={() => setShowModal(true)}
                disabled={!scooty.available}
                className="w-full px-6 py-3 bg-orange-600 text-white text-lg font-semibold rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {scooty.available ? 'Book This Scooty' : 'Not Available'}
              </button>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold dark:text-white">Book {scooty.name}</h2>
                <button onClick={() => setShowModal(false)}><X className="h-6 w-6" /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Start Date</label>
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full px-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">End Date</label>
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate || new Date().toISOString().split('T')[0]} className="w-full px-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 dark:text-gray-300">Start Time</label>
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full px-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" />
                </div>

                {startDate && endDate && (
                  <div className="bg-orange-50 dark:bg-gray-700 p-4 rounded-lg">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">Total Amount: ₹{calculateTotal()}</p>
                  </div>
                )}

                <button onClick={handleBooking} className="w-full px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700">
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
