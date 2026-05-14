let employees = JSON.parse(localStorage.getItem("employees")) || [];

// Display Data
function renderTable() {
  const table = document.getElementById("employeeTable");
  table.innerHTML = "";

  employees.forEach((emp, index) => {
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${emp.name}</td>
        <td>${emp.role}</td>
        <td>${emp.salary}</td>
        <td>
          <button class="edit" onclick="editEmployee(${index})">Edit</button>
          <button class="delete" onclick="deleteEmployee(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// Create / Update
function saveEmployee() {
  const id = document.getElementById("empId").value;
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const salary = document.getElementById("salary").value;

  if (!name || !role || !salary) {
    alert("Fill all fields");
    return;
  }

  if (id === "") {
    employees.push({ name, role, salary });
  } else {
    employees[id] = { name, role, salary };
  }

  localStorage.setItem("employees", JSON.stringify(employees));
  clearForm();
  renderTable();
}

// Edit
function editEmployee(index) {
  document.getElementById("empId").value = index;
  document.getElementById("name").value = employees[index].name;
  document.getElementById("role").value = employees[index].role;
  document.getElementById("salary").value = employees[index].salary;
}

// Delete
function deleteEmployee(index) {
  if (confirm("Delete this employee?")) {
    employees.splice(index, 1);
    localStorage.setItem("employees", JSON.stringify(employees));
    renderTable();
  }
}

// Clear Form
function clearForm() {
  document.getElementById("empId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("role").value = "";
  document.getElementById("salary").value = "";
}

// Load on start
window.onload = renderTable;