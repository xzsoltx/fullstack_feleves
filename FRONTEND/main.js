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

}