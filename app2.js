const sales = [
  { id: 1, region: "North", product: "A", amount: 100, month: "Jan" },
  { id: 2, region: "South", product: "B", amount: 200, month: "Jan" },
  { id: 3, region: "North", product: "A", amount: 150, month: "Feb" },
  { id: 4, region: "East", product: "C", amount: 300, month: "Feb" },
  { id: 5, region: "South", product: "B", amount: 250, month: "Mar" },
  { id: 6, region: "North", product: "C", amount: 180, month: "Mar" }
];

const groupedSales = sales.reduce((acc, sale) => {
  const key = `${sale.region}-${sale.product}`;

  if (!acc[key]) {
    acc[key] = [];
  }

  acc[key].push(sale);

  return acc;
}, {});

console.log("Grouped Sales:");
console.log(groupedSales);

const totalByRegion = sales.reduce((acc, sale) => {
  acc[sale.region] = (acc[sale.region] || 0) + sale.amount;
  return acc;
}, {});

console.log("\nTotal Sales By Region:");
console.log(totalByRegion);

const productTotals = sales.reduce((acc, sale) => {
  acc[sale.product] = (acc[sale.product] || 0) + sale.amount;
  return acc;
}, {});

const topProducts = Object.entries(productTotals)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3);

console.log("\nTop Performing Products:");
console.log(topProducts);

const monthlyGrowth = sales.reduce((acc, sale) => {
  acc[sale.month] = (acc[sale.month] || 0) + sale.amount;
  return acc;
}, {});

console.log("\nMonthly Growth Trends:");
console.log(monthlyGrowth);