import React, { useState, useEffect } from "react";
// Material UI imports or Tailwind/Bootstrap imports should be added as per preference.

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("first_name");
  const [filter, setFilter] = useState(""); // e.g., filter by domain
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://reqres.in/api/users?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.data);
        setLoading(false);
      });
  }, [page]);

  // Filter, Search, and Sort logic:
  let filtered = users
    .filter(
      (u) =>
        u.first_name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    )
    .filter(
      (u) =>
        filter === "" ||
        (filter === "reqres" && u.email.endsWith("@reqres.in")) ||
        (filter === "j" && u.first_name[0].toLowerCase() === "j")
    );

  filtered = filtered.sort((a, b) =>
    sortBy === "first_name"
      ? a.first_name.localeCompare(b.first_name)
      : a.email.localeCompare(b.email)
  );

  return (
    <div>
      <h1>User Directory</h1>
      <input
        placeholder="Search name/email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="first_name">Sort by Name</option>
        <option value="email">Sort by Email</option>
      </select>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">No Filter</option>
        <option value="reqres">Domain Filter</option>
        <option value="j">First Letter Filter (J)</option>
      </select>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      <button onClick={() => setPage(page + 1)}>Next</button>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>
                  <img src={user.avatar} alt="" width="50" />
                </td>
                <td>
                  {user.first_name} {user.last_name}
                </td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default App;
