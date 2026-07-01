import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.getSession()
        .then((data) => {
          setUser(data.user);
          setSession({ user: data.user });
        })
        .catch(() => {
          localStorage.removeItem('token');
          setUser(null);
          setSession(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signUp = async (username, password, phone, fullName, email) => {
    try {
      const data = await api.signUp(username, password, phone, fullName, email);
      localStorage.setItem('token', data.token);
      setUser(data.user);
      setSession({ user: data.user });
      return { data, error: null };
    } catch (err) {
      return { data: null, error: { message: err.message } };
    }
  };

  const signIn = async (username, password) => {
    try {
      const data = await api.signIn(username, password);
      localStorage.setItem('token', data.token);
      setUser(data.user);
      setSession({ user: data.user });
      return { data, error: null };
    } catch (err) {
      return { data: null, error: { message: err.message } };
    }
  };

  const signOut = async () => {
    api.signOut();
    setUser(null);
    setSession(null);
    return { error: null };
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  return useContext(AuthContext);
};
