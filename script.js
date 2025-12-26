function loadEmployees() {
  let employees = JSON.parse(localStorage.getItem("employees")) || [];
  let table = document.getElementById("employeeTable");
  table.innerHTML = "";

  employees.forEach((emp, index) => {
    let row = table.insertRow();

    row.insertCell(0).innerText = emp.name;
    row.insertCell(1).innerText = emp.department;
    row.insertCell(2).innerText = emp.salary;

    let actionCell = row.insertCell(3);
    actionCell.innerHTML = <button onclick="deleteEmployee(${index})">Delete</button>;
  });
}

function deleteEmployee(index) {
  let employees = JSON.parse(localStorage.getItem("employees"));
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  loadEmployees();
}
if (document.getElementById("employeeTable"))
{
  loadEmployees();
}