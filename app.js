const form = document.getElementById("addItemForm");
const tableBody = document.getElementById("inventoryTable");
const reportBody = document.getElementById("reportTable");
let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

function renderInventory() {
  tableBody.innerHTML = "";
  inventory.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.product || ""}</td>
      <td>${item.quantity || ""}</td>
      <td>${item.area || ""}</td>
      <td>${item.issuedFrom || ""}</td>
      <td>${item.receivablePerson || ""}</td>
      <td>
        <button onclick="editItem(${index})">Edit</button>
        <button onclick="deleteItem(${index})">Delete</button>
      </td>`;
    tableBody.appendChild(row);
  });
  renderReport();
}

function saveInventory() {
  localStorage.setItem("inventory", JSON.stringify(inventory));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const item = {
    product: document.getElementById("productName").value.trim(),
    quantity: document.getElementById("quantity").value.trim(),
    area: document.getElementById("area").value.trim(),
    issuedFrom: document.getElementById("issuedFrom").value,
    receivablePerson: document.getElementById("receivablePerson").value.trim()
  };
  const editIndex = document.getElementById("editIndex").value;
  if (editIndex !== "") {
    inventory[editIndex] = item;
    document.getElementById("editIndex").value = "";
    document.getElementById("cancelEdit").style.display = "none";
  } else {
    inventory.push(item);
  }
  saveInventory();
  renderInventory();
  form.reset();
});

function editItem(index) {
  const item = inventory[index];
  document.getElementById("productName").value = item.product;
  document.getElementById("quantity").value = item.quantity;
  document.getElementById("area").value = item.area;
  document.getElementById("issuedFrom").value = item.issuedFrom;
  document.getElementById("receivablePerson").value = item.receivablePerson;
  document.getElementById("editIndex").value = index;
  document.getElementById("cancelEdit").style.display = "inline-block";
}

function cancelEdit() {
  form.reset();
  document.getElementById("editIndex").value = "";
  document.getElementById("cancelEdit").style.display = "none";
}

function deleteItem(index) {
  inventory.splice(index, 1);
  saveInventory();
  renderInventory();
}

function renderReport() {
  reportBody.innerHTML = "";
  inventory.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.product || ""}</td>
      <td>${item.quantity || ""}</td>
      <td>${item.area || ""}</td>
      <td>${item.issuedFrom || ""}</td>
      <td>${item.receivablePerson || ""}</td>`;
    reportBody.appendChild(row);
  });
}

function filterReport() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = inventory.filter(item =>
    item.product.toLowerCase().includes(query) ||
    item.area.toLowerCase().includes(query) ||
    item.receivablePerson.toLowerCase().includes(query)
  );
  reportBody.innerHTML = "";
  filtered.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.product || ""}</td>
      <td>${item.quantity || ""}</td>
      <td>${item.area || ""}</td>
      <td>${item.issuedFrom || ""}</td>
      <td>${item.receivablePerson || ""}</td>`;
    reportBody.appendChild(row);
  });
}

function showSection(sectionId) {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("reports").style.display = "none";
  document.getElementById(sectionId).style.display = "block";
}

// Load dashboard on startup
renderInventory();
showSection("dashboard");