import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Auth from './containers/Auth';
import Cars from './containers/Cars';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Auth />} />
              <Route element={<PrivateRoute />}>
                  <Route path="/cars" element={<Cars />} />
              </Route>
          </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
