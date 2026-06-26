import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Phone, Mail, CreditCard as Edit2, Save } from 'lucide-react';
import { showToast } from '../utils/toast';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const handleSave = () => {
    updateProfile({ name, phone });
    setIsEditing(false);
    showToast('Profile updated successfully', 'success');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">My Profile</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 h-32"></div>

          <div className="px-8 pb-8">
            <div className="flex justify-between items-start -mt-16">
              <div className="bg-white dark:bg-gray-800 p-2 rounded-full">
                <div className="bg-orange-600 p-6 rounded-full">
                  <User className="h-16 w-16 text-white" />
                </div>
              </div>

              <button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className="mt-16 flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
              >
                {isEditing ? <Save className="h-4 w-4" /> : <Edit2 className="h-4 w-4" />}
                <span>{isEditing ? 'Save' : 'Edit Profile'}</span>
              </button>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  <User className="h-4 w-4" />
                  <span>Full Name</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                  />
                ) : (
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                )}
              </div>

              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </label>
                <p className="text-xl font-semibold text-gray-900 dark:text-white">{user?.email}</p>
              </div>

              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  <Phone className="h-4 w-4" />
                  <span>Phone</span>
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                  />
                ) : (
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{user?.phone}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 block">Role</label>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${user?.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                  {user?.role === 'admin' ? 'Admin' : 'User'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
