import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const loadDashboardData = createAsyncThunk(
  'data/load',
  async () => {
    try {
      const endpoints = [
        { name: 'users', url: '/data/users.json' },
        { name: 'merchants', url: '/data/merchants.json' },
        { name: 'purchases', url: '/data/purchases.json' },
        { name: 'notifications', url: '/data/notifications.json' },
        { name: 'members', url: '/data/members.json' }
      ];

      const results = {
        users: [],
        merchants: [],
        purchases: [],
        notifications: [],
        members: []
      };

      for (const endpoint of endpoints) {
        try {
          const response = await fetch(endpoint.url);
          if (response.ok) {
            results[endpoint.name] = await response.json();
            console.log(`Successfully loaded ${endpoint.name}`);
          } else {
            console.warn(`Failed to load ${endpoint.name}: ${response.status}`);
          }
        } catch (error) {
          console.warn(`Error loading ${endpoint.name}:`, error);
        }
      }

      return results;
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      throw error;
    }
  }
);

const dataSlice = createSlice({
  name: 'data',
  initialState: {
    loading: false,
    error: null,
    users: [],
    merchants: [],
    purchases: [],
    notifications: [],
    members: [],
    merchantSettings: { contributionRate: 5 },
    actionLoading: {},
    loadedFiles: {} // Track which files were successfully loaded
  },
  reducers: {
    approvePurchase: (state, action) => {
      const id = action.payload
      const item = state.purchases.find(p => p.id === id)
      if (item) item.status = 'approved'
    },
    setActionLoading: (state, action) => {
      const { id, loading } = action.payload
      state.actionLoading[id] = loading
    },
    setContributionRate: (state, action) => {
      state.merchantSettings.contributionRate = action.payload
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadDashboardData.pending, (state) => { 
        state.loading = true;
        state.error = null;
      })
      .addCase(loadDashboardData.fulfilled, (state, action) => {
        state.users = action.payload.users;
        state.merchants = action.payload.merchants;
        state.purchases = action.payload.purchases;
        state.notifications = action.payload.notifications;
        state.members = action.payload.members;
        state.loading = false;
        state.error = null;
        
        // Log which files were loaded
        console.log('Loaded data:', {
          users: action.payload.users.length,
          merchants: action.payload.merchants.length,
          purchases: action.payload.purchases.length,
          notifications: action.payload.notifications.length,
          members: action.payload.members.length
        });
      })
      .addCase(loadDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
  }
})

export const { 
  approvePurchase, 
  setActionLoading, 
  setContributionRate, 
  clearError 
} = dataSlice.actions;
export default dataSlice.reducer;