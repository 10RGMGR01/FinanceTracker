const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const groups = {
  Home: ["Mortgage", "Insurance", "Repairs", "Services", "Utilities"],
  "Daily living": [
    "Groceries",
    "Child care",
    "Dry cleaning",
    "Dining out",
    "Housecleaning service",
    "Dog walker",
  ],
  Transportation: [
    "Gas/fuel",
    "Insurance",
    "Repairs",
    "Car wash/detailing",
    "Parking",
    "Public transportation",
  ],
  Entertainment: [
    "Cable TV",
    "Video/DVD rentals",
    "Movies/plays",
    "Concerts/clubs",
  ],
  Health: [
    "Health club dues",
    "Insurance",
    "Prescriptions",
    "Over-the-counter drugs",
    "Co-payments",
    "Veterinarians/pet medicines",
    "Life insurance",
  ],
  Vacations: [
    "Plane fare",
    "Accommodations",
    "Food",
    "Souvenirs",
    "Pet boarding",
    "Rental car",
  ],
  Recreation: ["Gym fees", "Sports equipment", "Team dues", "Toys/child gear"],
  "Dues & subscriptions": [
    "Magazines",
    "Newspapers",
    "Internet connection",
    "Public radio",
    "Public television",
    "Religious organizations",
    "Charity",
  ],
  Personal: ["Clothing", "Gifts", "Salon/barber", "Books", "Music"],
  "Financial obligations": [
    "Long-term savings",
    "Retirement",
    "Credit card payments",
    "Income tax",
    "Other obligations",
  ],
};
const planned = {
  Home: 1800,
  "Daily living": 900,
  Transportation: 480,
  Entertainment: 270,
  Health: 330,
  Vacations: 500,
  Recreation: 180,
  "Dues & subscriptions": 230,
  Personal: 240,
  "Financial obligations": 270,
};
const defaultTransactions = [
  {
    id: 1,
    name: "Salary",
    category: "Wages",
    date: "2026-06-28",
    amount: 8500,
    type: "income",
  },
  {
    id: 2,
    name: "Fresh Market",
    category: "Groceries",
    date: "2026-06-29",
    amount: 186.42,
    type: "expense",
  },
  {
    id: 3,
    name: "Northstar Utilities",
    category: "Utilities",
    date: "2026-06-27",
    amount: 142.6,
    type: "expense",
  },
  {
    id: 4,
    name: "Spotify",
    category: "Music",
    date: "2026-06-26",
    amount: 14.99,
    type: "expense",
  },
  {
    id: 5,
    name: "Metro Transit",
    category: "Public transportation",
    date: "2026-06-25",
    amount: 54.0,
    type: "expense",
  },
  {
    id: 6,
    name: "Health Club",
    category: "Health club dues",
    date: "2026-06-23",
    amount: 49.99,
    type: "expense",
  },
  {
    id: 7,
    name: "Mortgage payment",
    category: "Mortgage",
    date: "2026-06-01",
    amount: 1800,
    type: "expense",
  },
  {
    id: 8,
    name: "Dining at Miro",
    category: "Dining out",
    date: "2026-06-17",
    amount: 89.25,
    type: "expense",
  },
  {
    id: 9,
    name: "Gas station",
    category: "Gas/fuel",
    date: "2026-06-14",
    amount: 72.4,
    type: "expense",
  },
  {
    id: 10,
    name: "Summer clothing",
    category: "Clothing",
    date: "2026-06-10",
    amount: 129.0,
    type: "expense",
  },
  {
    id: 11,
    name: "Interest earned",
    category: "Interest/dividends",
    date: "2026-06-01",
    amount: 43.75,
    type: "income",
  },
  {
    id: 12,
    name: "Weekend cinema",
    category: "Movies/plays",
    date: "2026-06-06",
    amount: 37.0,
    type: "expense",
  },
  {
    id: 13,
    name: "Extra card payment",
    category: "Credit card payments",
    date: "2026-06-04",
    amount: 584.35,
    type: "expense",
  },
  {
    id: 14,
    name: "Home internet",
    category: "Internet connection",
    date: "2026-06-03",
    amount: 80.0,
    type: "expense",
  },
];
let transactions =
  JSON.parse(localStorage.getItem("vault-transactions") || "null") ||
  defaultTransactions;
const categoryNames = [
  "Wages",
  "Interest/dividends",
  "Miscellaneous",
  ...Object.values(groups).flat(),
];
const iconFor = (type, category) =>
  type === "income"
    ? "↗"
    : category.includes("Grocer")
      ? "♧"
      : category.includes("Transport") || category.includes("Gas")
        ? "⌁"
        : category.includes("Music")
          ? "♫"
          : "◌";
function totals() {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const spend = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  return { income, spend, balance: 428.35 + income - spend };
}
function categoryFor(name) {
  return (
    Object.entries(groups).find(([, items]) =>
      items.some((i) => i.toLowerCase() === name.toLowerCase()),
    )?.[0] || "Other"
  );
}
function spentByGroup() {
  const result = {};
  Object.keys(groups).forEach((g) => (result[g] = 0));
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const g = categoryFor(t.category);
      if (result[g] !== undefined) result[g] += t.amount;
    });
  return result;
}
function transactionItem(t) {
  return `<div class="transaction"><span class="transaction-icon ${t.type}">${iconFor(t.type, t.category)}</span><span class="transaction-info"><strong>${t.name}</strong><small>${t.category} · ${new Date(t.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}</small></span><span class="transaction-amount ${t.type}">${t.type === "income" ? "+" : "−"}${money.format(t.amount)}</span></div>`;
}
function updateDashboard() {
  const { income, spend, balance } = totals();
  const percentage = Math.min(100, Math.round((spend / 5200) * 100));
  document.querySelector("#total-balance").textContent = money.format(balance);
  document.querySelector("#income-total").textContent = money.format(income);
  document.querySelector("#spending-total").textContent = money.format(spend);
  document.querySelector("#savings-rate").textContent =
    `${Math.max(0, Math.round(((income - spend) / income) * 100))}%`;
  document.querySelector("#card-balance").textContent = money.format(
    Math.max(0, balance - 7522.1),
  );
  document.querySelector("#spent-amount").textContent = money.format(spend);
  document.querySelector("#remaining-amount").textContent =
    money.format(Math.max(0, 5200 - spend)) + " left";
  document.querySelector("#budget-percent").textContent = percentage + "%";
  document.querySelector("#budget-donut").style.background =
    `conic-gradient(var(--blue) 0 ${percentage}%,#e7edf7 ${percentage}% 100%)`;
  document.querySelector(".budget-bar span").style.width = percentage + "%";
  document.querySelector(".budget-labels span:last-child").textContent =
    `${100 - percentage}% remaining`;
  document.querySelector("#recent-transactions").innerHTML = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map(transactionItem)
    .join("");
  const spent = spentByGroup();
  document.querySelector("#categories").innerHTML = Object.entries(spent)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(
      ([name, value], i) =>
        `<div class="category"><div class="category-top"><strong>${name}</strong><span>${money.format(value)} <b>/${money.format(planned[name])}</b></span></div><div class="category-bar"><i style="width:${Math.min(100, (value / planned[name]) * 100)}%;background:${["#1266ff", "#b9ff27", "#f0a2ad", "#6f87c8"][i]}"></i></div></div>`,
    )
    .join("");
}
function updateTable() {
  const term = document
      .querySelector("#transaction-search")
      .value.toLowerCase(),
    type = document.querySelector("#type-filter").value;
  const list = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter(
      (t) =>
        (type === "all" || t.type === type) &&
        `${t.name} ${t.category}`.toLowerCase().includes(term),
    );
  document.querySelector("#transaction-table").innerHTML =
    list
      .map(
        (t) =>
          `<tr><td><span class="table-name"><span class="transaction-icon ${t.type}">${iconFor(t.type, t.category)}</span>${t.name}</span></td><td>${t.category}</td><td>${new Date(t.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td><td class="amount-cell transaction-amount ${t.type}">${t.type === "income" ? "+" : "−"}${money.format(t.amount)}</td><td><button class="delete-button" data-delete="${t.id}" aria-label="Delete ${t.name}">×</button></td></tr>`,
      )
      .join("") ||
    '<tr><td colspan="5" style="text-align:center;padding:35px">No transactions match your search.</td></tr>';
}
function updateBudget() {
  const spent = spentByGroup(),
    total = Object.values(planned).reduce((s, n) => s + n, 0),
    used = Object.values(spent).reduce((s, n) => s + n, 0);
  document.querySelector("#planned-budget").textContent = money.format(total);
  document.querySelector("#summary-spent").textContent = money.format(used);
  document.querySelector("#summary-available").textContent = money.format(
    total - used,
  );
  document.querySelector("#budget-categories").innerHTML = Object.entries(
    groups,
  )
    .map(
      ([group, items]) =>
        `<article class="budget-group"><span class="group-total">${money.format(spent[group] || 0)} / ${money.format(planned[group])}</span><h3>${group}</h3><div class="budget-lines">${items
          .slice(0, 5)
          .map(
            (item) =>
              `<div class="budget-line"><span>${item}</span><em>${money.format(transactions.filter((t) => t.type === "expense" && t.category.toLowerCase() === item.toLowerCase()).reduce((s, t) => s + t.amount, 0))}</em><input aria-label="${item} budget" value="${Math.round(planned[group] / items.length)}" inputmode="decimal" /></div>`,
          )
          .join(
            "",
          )}${items.length > 5 ? `<div class="budget-line"><span>+ ${items.length - 5} more items</span><em></em><em></em></div>` : ""}</div></article>`,
    )
    .join("");
}
function render() {
  updateDashboard();
  updateTable();
  updateBudget();
  localStorage.setItem("vault-transactions", JSON.stringify(transactions));
}
document.querySelectorAll("[data-view]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    document
      .querySelectorAll(".view")
      .forEach((v) => v.classList.toggle("active", v.id === view));
    document
      .querySelectorAll(".nav-item")
      .forEach((v) => v.classList.toggle("active", v.dataset.view === view));
    document.querySelector("#page-title").textContent =
      view === "dashboard"
        ? "Good morning, Alex ✦"
        : view === "transactions"
          ? "Your transactions"
          : "Your budget plan";
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.querySelector(".sidebar").classList.remove("open");
  }),
);
const modal = document.querySelector("#transaction-modal");
document
  .querySelectorAll("#open-transaction,#open-transaction-2")
  .forEach((b) => b.addEventListener("click", () => modal.showModal()));
document.querySelector(".close").addEventListener("click", () => modal.close());
document.querySelector("#category-select").innerHTML = categoryNames
  .map((c) => `<option>${c}</option>`)
  .join("");
document.querySelector("#transaction-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  transactions.push({
    id: Date.now(),
    name: data.get("name"),
    amount: Number(data.get("amount")),
    type: data.get("type"),
    category: data.get("category"),
    date: data.get("date"),
  });
  e.target.reset();
  e.target.date.value = "2026-06-30";
  modal.close();
  render();
});
document
  .querySelector("#transaction-search")
  .addEventListener("input", updateTable);
document.querySelector("#type-filter").addEventListener("change", updateTable);
document.querySelector("#transaction-table").addEventListener("click", (e) => {
  const id = e.target.dataset.delete;
  if (id) {
    transactions = transactions.filter((t) => t.id !== Number(id));
    render();
  }
});
document
  .querySelector(".mobile-menu")
  .addEventListener("click", () =>
    document.querySelector(".sidebar").classList.toggle("open"),
  );
render();
