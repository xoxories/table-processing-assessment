fetch("Table_Input.csv")
  .then((response) => response.text())
  .then((data) => {
    const rows = data.trim().split("\n");

    const tableBody = document.getElementById("table1-body");

    const tableData = {};

    // Skip header row
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i].split(",");

      const key = cols[0];
      const value = Number(cols[1]);

      tableData[key] = value;

      // Create table row
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${key}</td>
        <td>${value}</td>
      `;

      tableBody.appendChild(tr);
    }

    // Process Table 2
    const alpha = tableData["A5"] + tableData["A20"];
    const beta = tableData["A15"] / tableData["A7"];
    const charlie = tableData["A13"] * tableData["A12"];

    document.getElementById("alpha-value").innerText = alpha;
    document.getElementById("beta-value").innerText = beta;
    document.getElementById("charlie-value").innerText = charlie;
  })
  .catch((error) => {
    console.error("Error loading CSV:", error);
  });
