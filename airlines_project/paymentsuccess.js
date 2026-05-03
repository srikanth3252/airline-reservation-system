// Generate Transaction ID
async function getTransaction() {
    try {
        const trans = document.getElementById("tnx");

        const res = await fetch("http://127.0.0.1:3000/generate-transaction-id");
        const data = await res.json();

        trans.innerText = "Transaction ID: " + data.message;

        // store transaction id
        localStorage.setItem("transaction_id", data.message);

    } catch (error) {
        console.log("Error fetching transaction:", error);
    }
}


// Load Ticket Details
function loadTicket() {

    const name = localStorage.getItem("name") || "N/A";
    const source = localStorage.getItem("source") || "N/A";
    const destination = localStorage.getItem("destination") || "N/A";
    const date = localStorage.getItem("date") || "N/A";

    document.getElementById("name").innerText =  name;
    document.getElementById("from").innerText = source;
    document.getElementById("to").innerText = destination;
    document.getElementById("date").innerText = date;
}


// Download Ticket (Print)
function downloadTicket() {
    window.print();
}


// Call functions when page loads
getTransaction();
loadTicket();