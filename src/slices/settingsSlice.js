import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/settings';

export const fetchSettings = createAsyncThunk(
  'settings/fetch',
  async () => {
    const response = await axios.get(`${API_URL}/user`);
    return response.data;
  }
);

export const updateProfile = createAsyncThunk(
  'settings/updateProfile',
  async (profileData) => {
    const response = await axios.put(`${API_URL}/profile`, profileData);
    return response.data;
  }
);

export const updatePreferences = createAsyncThunk(
  'settings/updatePreferences',
  async (preferences) => {
    const response = await axios.put(`${API_URL}/preferences`, preferences);
    return response.data;
  }
);

export const addProperty = createAsyncThunk(
  'settings/addProperty',
  async (propertyData) => {
    const response = await axios.post(`${API_URL}/properties`, propertyData);
    return response.data;
  }
);

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    profile: {
      name: '',
      email: '',
      phone: '',
    },
    preferences: {
      theme: 'light',
      language: 'en',
      currency: 'USD',
      notifications: {
        usageAlerts: true,
        billingAlerts: true,
        outageAlerts: true,
      },
    },
    userProperties: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    toggleTheme: (state) => {
      state.preferences.theme = state.preferences.theme === 'light' ? 'dark' : 'light';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.profile = action.payload.profile;
        state.preferences = action.payload.preferences;
        state.userProperties = action.payload.properties;
        state.status = 'succeeded';
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.status = 'succeeded';
      })
      .addCase(updatePreferences.fulfilled, (state, action) => {
        state.preferences = action.payload;
        state.status = 'succeeded';
      })
      .addCase(addProperty.fulfilled, (state, action) => {
        state.userProperties.push(action.payload);
        state.status = 'succeeded';
      })
      .addMatcher(
        action => action.type.endsWith('/pending'),
        (state) => { state.status = 'loading'; }
      )
      .addMatcher(
        action => action.type.endsWith('/rejected'),
        (state, action) => {
          state.status = 'failed';
          state.error = action.error.message;
        }
      );
  },
});

export const { toggleTheme } = settingsSlice.actions;
export default settingsSlice.reducer;