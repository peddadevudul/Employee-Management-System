import { configureStore } from "@reduxjs/toolkit";
import recordReducer from "../Slices/RecordSlice";


const store = configureStore({
  reducer: {
     record: recordReducer,
     
  },
});

export default store;