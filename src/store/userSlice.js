import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchRandomUser = createAsyncThunk(
	"user/fetchRandomUser",
	async () => {
		const res = await fetch("https://randomuser.me/api/");
		const data = await res.json();
		return { ...data.results[0], key: Date.now() };
	}
);

const initialState = {
	user: null,
	status: "idle", // idle | loading | succeeded | failed
	error: null,
};

const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchRandomUser.pending, (state) => {
				state.status = "loading";
				state.user = null;
				state.error = null;
			})
			.addCase(fetchRandomUser.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.user = action.payload;
			})
			.addCase(fetchRandomUser.rejected, (state, action) => {
				state.status = "failed";
				state.error = action.error?.message || "Failed to fetch user";
			});
	},
});

export default userSlice.reducer;

