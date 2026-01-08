import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { medicineService } from '../../services/medicine.service';

export const fetchMedicines = createAsyncThunk(
  'medicines/fetchMedicines',
  async (params, { rejectWithValue }) => {
    try {
      return await medicineService.getMedicines(params);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch medicines');
    }
  }
);

export const createMedicine = createAsyncThunk(
  'medicines/create',
  async (formData, { rejectWithValue }) => {
    try {
      return await medicineService.createMedicine(formData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create medicine');
    }
  }
);

export const updateMedicine = createAsyncThunk(
  'medicines/update',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      return await medicineService.updateMedicine(id, formData);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update medicine');
    }
  }
);

export const deleteMedicine = createAsyncThunk(
  'medicines/delete',
  async (id, { rejectWithValue }) => {
    try {
      await medicineService.deleteMedicine(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete medicine');
    }
  }
);

const medicineSlice = createSlice({
  name: 'medicines',
  initialState: {
    medicines: [],
    pagination: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMedicines.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMedicines.fulfilled, (state, action) => {
        state.loading = false;
        state.medicines = action.payload.medicines;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMedicines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createMedicine.fulfilled, (state, action) => {
        state.medicines.unshift(action.payload.medicine);
      })
      .addCase(updateMedicine.fulfilled, (state, action) => {
        const index = state.medicines.findIndex(medicine => medicine._id === action.payload.medicine._id);
        if (index !== -1) {
          state.medicines[index] = action.payload.medicine;
        }
      })
      .addCase(deleteMedicine.fulfilled, (state, action) => {
        state.medicines = state.medicines.filter(medicine => medicine._id !== action.payload);
      });
  },
});

export const { clearError } = medicineSlice.actions;
export default medicineSlice.reducer;