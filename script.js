const scriptURL = "PASTE_YOUR_GOOGLE_SCRIPT_URL_HERE";

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let ticketId = "TIC" + Date.now();

    let data = {
        ticketId: ticketId,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        category: document.getElementById("category").value,
        type: document.getElementById("type").value,
        priority: document.getElementById("priority").value,
        description: document.getElementById("description").value,
        engineer: document.getElementById("engineer").value,
        status: document.getElementById("status").value,
        remarks: ""
    };

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify(data)
    })
    .then(res => alert("Thanks, Ticket ID: " + ticketId))
    .catch(err => alert("Error"));

    document.getElementById("form").reset();
});