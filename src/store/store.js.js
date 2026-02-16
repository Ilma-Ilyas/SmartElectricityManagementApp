import { configureStore } from '@reduxjs/toolkit';
// import userReducer from './slices/userSlice.js';
import userReducer from '../slices/userSlice';


export default configureStore({
  reducer: {
    user: userReducer,
  },
});


