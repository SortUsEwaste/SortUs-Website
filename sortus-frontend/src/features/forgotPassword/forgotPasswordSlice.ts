import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface ForgotPasswordState {
  loading: boolean;
  error: string | null;
  message: string | null;
  verified: boolean;
}

const initialState: ForgotPasswordState = {
  loading: false,
  error: null,
  message: null,
  verified: false,
};

export const sendOtp = createAsyncThunk(
  "forgotPassword/sendOtp",
  async (email: string, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/fp/email_submit`,
        { email },
        { withCredentials: true }
      );
      return res.data.message;
    } catch (err: any) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to send OTP"
      );
    }
  }
);

export const submitOtp = createAsyncThunk(
  "forgotPassword/submitOtp",
  async (
    { email, otp }: { email: string; otp: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/fp/otp_submit/${email}`,
        { otp },
        { withCredentials: true }
      );
      return res.data.message;
    } catch (err: any) {
      return rejectWithValue(
        err?.response?.data?.message || "OTP verification failed"
      );
    }
  }
);

export const resetPassword = createAsyncThunk(
  "forgotPassword/resetPassword",
  async (
    { email, newPassword }: { email: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/auth/fp/new_password/${email}`,
        {
          newPassword,
        },
        { withCredentials: true }
      );
      return res.data.message;
    } catch (err: any) {
      return rejectWithValue(
        err?.response?.data?.message || "Password reset failed"
      );
    }
  }
);

const forgotPasswordSlice = createSlice({
  name: "forgotPassword",
  initialState,
  reducers: {
    clearForgotPasswordState: (state) => {
      state.loading = false;
      state.error = null;
      state.message = null;
      state.verified = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(submitOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload;
        state.verified = true;
      })
      .addCase(submitOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearForgotPasswordState } = forgotPasswordSlice.actions;
export default forgotPasswordSlice.reducer;
