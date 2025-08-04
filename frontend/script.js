// script.js

fetch("http://localhost:5000/api/interns")
  .then(res => res.json())
  .then(data => {
    const tableBody = document.getElementById("internTableBody");

    data.forEach(intern => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${intern.name}</td>
        <td>${intern.email}</td>
      `;

      tableBody.appendChild(row);
    });
  })
  .catch(err => {
    console.error("Error fetching intern data:", err);
  });
