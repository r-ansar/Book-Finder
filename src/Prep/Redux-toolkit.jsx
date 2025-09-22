// When to use it:

// For large apps with complex state (e.g., shopping cart, APIs, authentication, filters).

// When you need predictable state management and tools like Redux DevTools.



// How to use:
// Make a slice, Make store and add slice, Connect store to App, Use in any component




// counterSlice.js
// import { createSlice } from "@reduxjs/toolkit";

// const counterSlice = createSlice({
//   name: "counter",
//   initialState: { value: 0 },   // state starts with value 0
//   reducers: {
//     increment: (state) => { state.value += 1; },
//     decrement: (state) => { state.value -= 1; },
//     reset: (state) => { state.value = 0; }
//   }
// });

// export const { increment, decrement, reset } = counterSlice.actions;
// export default counterSlice.reducer;




// Store.js
// import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from "./counterSlice";

// const store = configureStore({
//   reducer: {
//     counter: counterReducer
//   }
// });

// export default store;




// App.js
// import React from "react";
// import ReactDOM from "react-dom/client";
// import { Provider } from "react-redux";
// import App from "./App";
// import store from "./store";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <Provider store={store}>
//     <App />
//   </Provider>
// );




// Component
// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { increment, decrement, reset } from "./counterSlice";

// function Counter() {
//   const count = useSelector((state) => state.counter.value); 
//   const dispatch = useDispatch();

//   return (
//     <div>
//       <h1>Counter: {count}</h1>
//       <button onClick={() => dispatch(increment())}>+</button>
//       <button onClick={() => dispatch(decrement())}>-</button>
//       <button onClick={() => dispatch(reset())}>Reset</button>
//     </div>
//   );
// }

// export default Counter;



// Another Example

// // store.js
// import { configureStore, createSlice } from "@reduxjs/toolkit";

// // user slice
// const userSlice = createSlice({
//   name: "user",
//   initialState: { name: "", isLoggedIn: false },
//   reducers: {
//     login: (state, action) => {
//       state.name = action.payload;
//       state.isLoggedIn = true;
//     },
//     logout: (state) => {
//       state.name = "";
//       state.isLoggedIn = false;
//     },
//   },
// });

// // cart slice
// const cartSlice = createSlice({
//   name: "cart",
//   initialState: { items: [] },
//   reducers: {
//     addItem: (state, action) => {
//       state.items.push(action.payload);
//     },
//     removeItem: (state, action) => {
//       state.items = state.items.filter((item) => item.id !== action.payload);
//     },
//   },
// });

// // store with multiple slices
// export const store = configureStore({
//   reducer: {
//     user: userSlice.reducer,
//     cart: cartSlice.reducer,
//   },
// });

// // export actions
// export const { login, logout } = userSlice.actions;
// export const { addItem, removeItem } = cartSlice.actions;


// import { useDispatch, useSelector } from "react-redux";
// import { login, addItem } from "./store";

// function App() {
//   const dispatch = useDispatch();
//   const user = useSelector((state) => state.user);
//   const cart = useSelector((state) => state.cart);

//   return (
//     <div>
//       <h1>Hello {user.isLoggedIn ? user.name : "Guest"}</h1>
//       <button onClick={() => dispatch(login("Raheem"))}>Login</button>
//       <button onClick={() => dispatch(addItem({ id: 1, name: "Book" }))}>
//         Add Book
//       </button>

//       <p>Cart: {cart.items.map((i) => i.name).join(", ")}</p>
//     </div>
//   );
// }
