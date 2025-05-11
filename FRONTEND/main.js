async function submitData() 
{
    const itemsRaw = document.getElementById('itemsInput').value;
    const backpackCapacity = parseInt(document.getElementById('capacityInput').value);

    try
    {
        const response = await fetch('http://localhost:5021/BackpackApi', 
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ itemsRaw, backpackCapacity })
        });

        if (!response.ok)
        {
            throw new Error(`Hiba a szerver válaszában: ${response.status}`);
        }
    

    const solution = await response.json();

    console.log("Szerver válasz: " + solution);

    renderResult(solution);
    } catch (error) 
    {
        console.error("Hiba történt:", error);
        alert("Hiba történt a kérés során: " + error.message);
    }
}

function renderResult(backpack)
{
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#F1C40F', '#8E44AD', '#E74C3C', '#3498DB', '#2ECC71'];
    const table = document.createElement('table');
    table.className = "table table-bordered";

    const row = document.createElement('tr');

    const legend = document.getElementById('legend');
    legend.innerHTML = "<strong>Színjelölések:</strong><br>";

    let totalSize = 0;
    backpack.selectedItems.forEach((item, index) => 
    {
        const color = colors[index % colors.length];

        for (let i = 0; i < item.size; i++) 
        {
            const cell = document.createElement('td');
            cell.className = "cell";
            cell.style.backgroundColor = color;
            cell.title = `${item.name} (${item.size}, ${item.value})`;
            row.appendChild(cell);
        }

        const legendItem = '<span class="color-box" style="background-color: ' + color + ';"></span>' + item.name + ' (' + item.size + ', ' + item.value + ')<br>';
        legend.innerHTML += legendItem;

        totalSize += item.size;
    });

    table.appendChild(row);
    const resultTable = document.getElementById('resultTable');

    resultTable.innerHTML = "<p><strong>Teljes érték:</strong> " + backpack.totalValue + "</p>";
    resultTable.appendChild(table);
}