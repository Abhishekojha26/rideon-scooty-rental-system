export interface Scooty {
  id: string;
  name: string;
  model: string;
  image: string;
  pricePerHour: number;
  pricePerDay: number;
  location: string;
  available: boolean;
  fuelType: string;
  category: string;
}

export interface Booking {
  id: string;
  userId: string;
  scootyId: string;
  startDate: string;
  endDate: string;
  startTime: string;
  totalAmount: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'user';
  isBlocked: boolean;
}

export const mockScooties: Scooty[] = [
  { id: '1', name: 'Honda Activa 6G', model: '2024', image: 'https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 50, pricePerDay: 400, location: 'Mumbai', available: true, fuelType: 'Petrol', category: 'Standard' },
  { id: '2', name: 'TVS Jupiter', model: '2024', image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 45, pricePerDay: 350, location: 'Delhi', available: true, fuelType: 'Petrol', category: 'Standard' },
  { id: '3', name: 'Suzuki Access 125', model: '2023', image: 'https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 55, pricePerDay: 450, location: 'Bangalore', available: true, fuelType: 'Petrol', category: 'Premium' },
  { id: '4', name: 'Hero Pleasure Plus', model: '2024', image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 40, pricePerDay: 320, location: 'Pune', available: false, fuelType: 'Petrol', category: 'Standard' },
  { id: '5', name: 'Ather 450X', model: '2024', image: 'https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 70, pricePerDay: 600, location: 'Hyderabad', available: true, fuelType: 'Electric', category: 'Premium' },
  { id: '6', name: 'Ola S1 Pro', model: '2024', image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 65, pricePerDay: 550, location: 'Chennai', available: true, fuelType: 'Electric', category: 'Premium' },
  { id: '7', name: 'Yamaha Fascino', model: '2023', image: 'https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 50, pricePerDay: 400, location: 'Kolkata', available: true, fuelType: 'Petrol', category: 'Standard' },
  { id: '8', name: 'Bajaj Chetak', model: '2024', image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 60, pricePerDay: 500, location: 'Jaipur', available: true, fuelType: 'Electric', category: 'Premium' },
  { id: '9', name: 'Honda Dio', model: '2024', image: 'https://images.pexels.com/photos/2393816/pexels-photo-2393816.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 45, pricePerDay: 370, location: 'Ahmedabad', available: true, fuelType: 'Petrol', category: 'Standard' },
  { id: '10', name: 'TVS iQube', model: '2024', image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=600', pricePerHour: 60, pricePerDay: 500, location: 'Lucknow', available: true, fuelType: 'Electric', category: 'Premium' },
];

export const mockBookings: Booking[] = [
  { id: 'b1', userId: '2', scootyId: '1', startDate: '2025-10-10', endDate: '2025-10-10', startTime: '10:00', totalAmount: 400, status: 'approved', paymentStatus: 'paid' },
  { id: 'b2', userId: '2', scootyId: '3', startDate: '2025-10-15', endDate: '2025-10-16', startTime: '09:00', totalAmount: 900, status: 'pending', paymentStatus: 'pending' },
];

export const mockUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@rental.in', phone: '9876543210', role: 'admin', isBlocked: false },
  { id: '2', name: 'John Doe', email: 'user@rental.in', phone: '9123456789', role: 'user', isBlocked: false },
  { id: '3', name: 'Priya Sharma', email: 'priya@gmail.com', phone: '9988776655', role: 'user', isBlocked: false },
];

let bookings = [...mockBookings];
let scooties = [...mockScooties];
let users = [...mockUsers];

export const getScooties = () => scooties;
export const getScooty = (id: string) => scooties.find(s => s.id === id);
export const addScooty = (scooty: Scooty) => { scooties.push(scooty); };
export const updateScooty = (id: string, data: Partial<Scooty>) => {
  scooties = scooties.map(s => s.id === id ? { ...s, ...data } : s);
};
export const deleteScooty = (id: string) => { scooties = scooties.filter(s => s.id !== id); };

export const getBookings = () => bookings;
export const getUserBookings = (userId: string) => bookings.filter(b => b.userId === userId);
export const addBooking = (booking: Booking) => { bookings.push(booking); };
export const updateBooking = (id: string, data: Partial<Booking>) => {
  bookings = bookings.map(b => b.id === id ? { ...b, ...data } : b);
};
export const cancelBooking = (id: string) => {
  bookings = bookings.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b);
};

export const getUsers = () => users;
export const toggleUserBlock = (id: string) => {
  users = users.map(u => u.id === id ? { ...u, isBlocked: !u.isBlocked } : u);
};
