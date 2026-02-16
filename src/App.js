

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import { useDispatch } from 'react-redux';
import { Provider } from 'react-redux'; // Import Provider from react-redux
import store from './store/store.js'; // Import your Redux store
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Billing from './pages/Billing';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Support from './pages/Support';
import { fetchUserData } from './slices/userSlice';
import { startFakeDataServer } from './services/fakeDataServer';
import 'antd/dist/reset.css';

const App = () => {
  const dispatch = useDispatch();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    dispatch(fetchUserData());
    startFakeDataServer();
  }, [dispatch]);

  return (
    <Provider store={store}> {/* Wrap your component tree with Provider and pass the store */}
      <ConfigProvider theme={{ algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm }}>
        <Router>
          <div className="app">
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <Routes>
              <Route exact path="/" element={<Dashboard />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/support" element={<Support />} />
            </Routes>
          </div>
        </Router>
      </ConfigProvider>
    </Provider>
  );
};

export default App;


