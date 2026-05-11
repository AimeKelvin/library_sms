import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {

    fetch('http://localhost:1000/auth/check-session', { credentials: 'include' })
      .then(res => setIsAuth(true))
      .catch(() => setIsAuth(false));
  }, []);

  if (isAuth === null) return <div>Loading...</div>; 
  return isAuth ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;