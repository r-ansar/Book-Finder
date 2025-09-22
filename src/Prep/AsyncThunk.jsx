// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// // 1. Create async thunk
// export const fetchUsers = createAsyncThunk(
//   'users/fetchUsers',
//   async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/users');
//     if (!response.ok) throw new Error("Failed to fetch users");
//     return response.json();
//   }
// );

// // 2. Create slice with loading, error, data
// const usersSlice = createSlice({
//   name: 'users',
//   initialState: {
//     data: [],       // store fetched users
//     isLoading: false,
//     error: null
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchUsers.pending, (state) => {
//         state.isLoading = true;
//         state.error = null; // reset error when new request starts
//       })
//       .addCase(fetchUsers.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.data = action.payload; // save API data
//       })
//       .addCase(fetchUsers.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.error.message; // save error message
//       });
//   }
// });

// export default usersSlice.reducer;





// // using in a component
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchUsers } from './usersSlice';

// const UsersList = () => {
//   const dispatch = useDispatch();
//   const { data, isLoading, error } = useSelector((state) => state.users);

//   useEffect(() => {
//     dispatch(fetchUsers());
//   }, [dispatch]);

//   if (isLoading) return <p>Loading users...</p>;
//   if (error) return <p>Error: {error}</p>;

//   return (
//     <ul>
//       {data.map((user) => (
//         <li key={user.id}>{user.name}</li>
//       ))}
//     </ul>
//   );
// };

// export default UsersList;
