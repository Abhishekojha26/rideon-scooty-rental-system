import { useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Clock, MapPin, Zap } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Rent a Scooty,<br />Explore India!
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Affordable, convenient, and eco-friendly scooter rentals across major Indian cities. Book now and ride in minutes!
          </p>
          <button
            onClick={() => navigate('/scooties')}
            className="inline-flex items-center px-8 py-4 bg-orange-600 text-white text-lg font-semibold rounded-lg hover:bg-orange-700 shadow-lg transform hover:scale-105 transition"
          >
            Book a Scooty Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>

        {/* Banner Image */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Scooty"
            className="w-full h-96 object-cover"
          />
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
            <Shield className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Safe & Secure</h3>
            <p className="text-gray-600 dark:text-gray-300">Verified scooters with insurance coverage</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
            <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Flexible Hours</h3>
            <p className="text-gray-600 dark:text-gray-300">Hourly or daily rental options</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
            <MapPin className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Pan-India</h3>
            <p className="text-gray-600 dark:text-gray-300">Available in 10+ major cities</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
            <Zap className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Instant Booking</h3>
            <p className="text-gray-600 dark:text-gray-300">Book in seconds, ride in minutes</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-orange-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Hit the Road?</h2>
          <p className="text-xl text-orange-100 mb-8">Join thousands of happy riders across India</p>
          <button
            onClick={() => navigate('/scooties')}
            className="px-8 py-4 bg-white text-orange-600 text-lg font-semibold rounded-lg hover:bg-gray-100 shadow-lg transform hover:scale-105 transition"
          >
            Browse Scooties
          </button>
        </div>
      </div>
    </div>
  );
};
