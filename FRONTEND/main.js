async function submitData() 
{
    const itemsRaw = document.getElementById('itemsInput').value;
    const backpackCapacity = parseInt(document.getElementById('capacityInput').value);

    const response = await fetch('http://localhost:5021/BackpackApi', 
    {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemsRaw, backpackCapacity })
    });

    const solution = await response.json();
    renderResult(solution);
}

function renderResult(backpack)
{
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#F1C40F', '#8E44AD', '#E74C3C', '#3498DB', '#2ECC71'];
    const table = document.createElement('table');
    table.className = "table table-bordered";

    const row = document.createElement('tr');
    const legend = document.getElementById('legend');
}