import axios from "axios";

// GET → Read Data
// Purpose: fetch data from server.

// Fetch
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(res => res.json())
  .then(data => console.log("GET:", data));

// Axios
axios.get("https://jsonplaceholder.typicode.com/posts/1")
  .then(res => console.log("GET:", res.data));



// POST → Create Data
// Purpose: add new entry.

// Fetch
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "New Post",
    body: "Hello world!",
    userId: 1
  })
})
  .then(res => res.json())
  .then(data => console.log("POST:", data));

// Axios
axios.post("https://jsonplaceholder.typicode.com/posts", {
  title: "New Post",
  body: "Hello world!",
  userId: 1
})
  .then(res => console.log("POST:", res.data));


// PUT / PATCH → Update Data
// Purpose: change existing entry.
// PUT → replace the whole object.
// PATCH → update only specific fields.

// PUT with Fetch
fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: 1,
    title: "Updated Title",
    body: "New content here",
    userId: 1
  })
})
  .then(res => res.json())
  .then(data => console.log("PUT:", data));

// PATCH with Axios
axios.patch("https://jsonplaceholder.typicode.com/posts/1", {
  title: "Partially Updated Title"
})
  .then(res => console.log("PATCH:", res.data));



// DELETE → Remove Data
// Purpose: remove entry by id.

// Fetch
fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "DELETE"
})
  .then(() => console.log("DELETE: Post removed"));

// Axios
axios.delete("https://jsonplaceholder.typicode.com/posts/1")
  .then(() => console.log("DELETE: Post removed"));
