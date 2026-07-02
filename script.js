let entries = [];

function addEntry() {
  const desc = document.getElementById("descInput").value.trim();
  const amount = parseFloat(document.getElementById("amountInput").value);
  const type = document.getElementById("typeInput").value;

  if (!desc || isNaN(amount)) return;

  const entry = { desc, amount, type };
  entries.push(entry);
  renderEntries();
  updateBalance();

  document.getElementById("descInput").value = "";
  document.getElementById("amountInput").value = "";
}

function renderEntries() {
  const list = document.getElementById("entryList");
  list.innerHTML = "";

  entries.forEach((entry, index) => {
    const li = document.createElement("li");
    li.classList.add(entry.type);
    li.innerHTML = `
      <span>${entry.desc} - ₹${entry.amount}</span>
      <button onclick="deleteEntry(${index})">❌</button>
    `;
    list.appendChild(li);
  });
}

function deleteEntry(index) {
  entries.splice(index, 1);
  renderEntries();
  updateBalance();
}

function updateBalance() {
  let balance = 0;
  entries.forEach(entry => {
    balance += entry.type === "income" ? entry.amount : -entry.amount+2;
  });
  document.getElementById("balance").textContent = `₹${balance}`;
}

document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark-mode");
};
