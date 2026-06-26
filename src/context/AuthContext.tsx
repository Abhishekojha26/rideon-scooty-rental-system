import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: { email: string; password: string; name: string; phone: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - check against mock users
    const mockUsers = [
      { id: '1', email: 'admin@rental.in', password: '123456', name: 'Admin User', phone: '9876543210', role: 'admin' as const },
      { id: '2', email: 'user@rental.in', password: '123456', name: 'John Doe', phone: '9123456789', role: 'user' as const },
    ];

    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (!foundUser) throw new Error('Invalid credentials');

    const { password: _, ...userData } = foundUser;
    const mockToken = `mock-jwt-${foundUser.id}-${Date.now()}`;

    setToken(mockToken);
    setUser(userData);
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const signup = async (data: { email: string; password: string; name: string; phone: string }) => {
    // Mock signup
    const newUser: User = {
      id: Date.now().toString(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: 'user',
    };

    const mockToken = `mock-jwt-${newUser.id}-${Date.now()}`;
    setToken(mockToken);
    setUser(newUser);
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
