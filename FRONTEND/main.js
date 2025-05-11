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
    console.log(`Hátizsák kapacitás: ${backpack.backpackCapacity}, Magasság: ${backpack.height}, Szélesség: ${backpack.width}`);
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#F1C40F', '#8E44AD', '#E74C3C', '#3498DB', '#2ECC71', '#9B59B6', '#E67E22', '#1ABC9C', '#F39C12', '#D35400', '#2980B9', '#27AE60', '#8E44AD'];

    const totalSize = backpack.backpackCapacity;
    const height = Math.ceil(Math.sqrt(totalSize));
    const width = Math.ceil(totalSize / height);

    const grid = Array.from({ length: height }, () => Array(width).fill(null));

    let currentRow = 0;
    let currentCol = 0;

    const table = document.createElement('table');
    table.className = "table table-bordered";

    const legend = document.getElementById('legend');
    legend.innerHTML = "<strong>Színjelölések:</strong><br>";
    legend.innerHTML += '<span class="color-box" style="background-color: white;"></span> Üres hely<br>';

    alert("slectedItems.forEach előtt");

    backpack.selectedItems.forEach((item, index) => 
    {
        let placed = 0;
        const color = colors[index % colors.length];

        let attempts = 0;
        const maxAttempts = height * width;

        while (placed < item.size && attempts < maxAttempts) 
        {
            if (currentRow >= height) 
            { break; }

            if (currentRow < height && currentCol < width && grid[currentRow][currentCol] === null) 
            {
                grid[currentRow][currentCol] = { ...item, color };
                placed++;
            }

            currentCol++;
            if (currentCol >= width) 
            {
                currentCol = 0;
                currentRow++;
            }
        }

        const legendItem = '<span class="color-box" style="background-color: ' + color + ';"></span>' + item.name + ' (' + item.size + ', ' + item.value + ')<br>';
        legend.innerHTML += legendItem;
    });

    alert("slectedItems.forEach után");

    for (let i = 0; i < height; i++) 
    {
        const row = document.createElement('tr');
        for (let j = 0; j < width; j++) 
        {
            const cell = document.createElement('td');
            cell.className = "cell";

            const currentCell = grid[i][j];

            if (currentCell)
            {
                cell.style.backgroundColor = currentCell.color;
                cell.innerHTML = currentCell.name + ' (' + currentCell.size + ', ' + currentCell.value + ')';
            } 
            else 
            {
                cell.style.backgroundColor = 'white';
                cell.innerHTML = 'Üres hely';
            }
            row.appendChild(cell);
        }
        table.appendChild(row);
    }

    const resultTable = document.getElementById('resultTable');

    resultTable.innerHTML = "<p><strong>Teljes érték:</strong> " + backpack.totalValue + "</p>";
    resultTable.appendChild(table);
}