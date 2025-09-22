// // with type
// type User = {
//   id: number;
//   name: string;
// };

// // with interface
// interface Product {
//   id: number;
//   price: number;
// }
// They are almost the same.
// In React, you’ll use both — either works.



// Typing Props in React

// type GreetingProps = {
//   name: string;
//   age?: number; // optional prop
// };

// function Greeting({ name, age }: GreetingProps) {
//   return (
//     <div>
//       <h1>Hello, {name} 👋</h1>
//       {age && <p>You are {age} years old.</p>}
//     </div>
//   );
// }

// export default Greeting;
// Usage:

// <Greeting name="Raheem" age={18} />
// <Greeting name="Sara" /> {/* age is optional */}




// Props with Arrays & Functions

// interface User {
//   id: number;
//   name: string;
// }

// interface UserListProps {
//   users: User[];
//   onSelect: (id: number) => void; // function prop
// }

// function UserList({ users, onSelect }: UserListProps) {
//   return (
//     <ul>
//       {users.map((u) => (
//         <li key={u.id} onClick={() => onSelect(u.id)}>
//           {u.name}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default UserList;

// Usage:

// <UserList
//   users={[{ id: 1, name: "Ali" }, { id: 2, name: "Ayesha" }]}
//   onSelect={(id) => console.log("Clicked user", id)}
// />




// Props with Children

// type CardProps = {
//   title: string;
//   children: React.ReactNode;
// };

// function Card({ title, children }: CardProps) {
//   return (
//     <div style={{ border: "1px solid gray", padding: "1rem" }}>
//       <h2>{title}</h2>
//       {children}
//     </div>
//   );
// }

// Usage:

// <Card title="Welcome">
//   <p>This is inside the card!</p>
// </Card>
