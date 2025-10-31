import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";

export const store = configureStore({
	reducer: {
		theme: themeReducer,
		user: userReducer,
	},
});

export default store;

