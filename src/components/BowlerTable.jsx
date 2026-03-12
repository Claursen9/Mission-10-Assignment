import { useState, useEffect } from "react";

function BowlerTable() {
  const [bowlers, setBowlers] = useState([]);

  useEffect(() => {
    fetch("https://localhost:7156/api/bowlers")
      .then((res) => res.json())
      .then((data) => setBowlers(data));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Team</th>
          <th>Address</th>
          <th>City</th>
          <th>State</th>
          <th>Zip</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {bowlers.map((b, i) => (
          <tr key={i}>
            <td>{b.fullName}</td>
            <td>{b.teamName}</td>
            <td>{b.address}</td>
            <td>{b.city}</td>
            <td>{b.state}</td>
            <td>{b.zip}</td>
            <td>{b.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BowlerTable;