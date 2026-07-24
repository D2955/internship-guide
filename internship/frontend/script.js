const API_URL = "http://localhost:5000/records";

const form = document.getElementById("wasteForm");
const table = document.getElementById("recordTable");

async function loadRecords() {

    const response = await fetch(API_URL);
    const records = await response.json();

    table.innerHTML = "";

    let total = 0;
    let recyclable = 0;
    let nonRecyclable = 0;

    records.forEach(record => {

        total += Number(record.weight);

        if (
            record.wasteType === "Plastic" ||
            record.wasteType === "Paper" ||
            record.wasteType === "Metal"
        ) {
            recyclable += Number(record.weight);
        } else {
            nonRecyclable += Number(record.weight);
        }

        table.innerHTML += `
        <tr>
            <td>${record.date}</td>
            <td>${record.location}</td>
            <td>${record.wasteType}</td>
            <td>${record.weight} kg</td>
            <td>
                <button onclick="deleteRecord(${record.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("totalWaste").innerHTML = total + " kg";
    document.getElementById("recyclableWaste").innerHTML = recyclable + " kg";
    document.getElementById("nonRecyclableWaste").innerHTML = nonRecyclable + " kg";
}

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const newRecord = {

        date: document.getElementById("date").value,

        location: document.getElementById("location").value,

        wasteType: document.getElementById("wasteType").value,

        weight: document.getElementById("weight").value

    };

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(newRecord)

    });

    const result = await response.json();

    alert(result.message);

    form.reset();

    loadRecords();

});

async function deleteRecord(id) {

    await fetch(API_URL + "/" + id, {

        method: "DELETE"

    });

    loadRecords();

}

loadRecords();