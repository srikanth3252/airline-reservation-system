const container = document.getElementById("flights-container");

// get data from search page
const source = localStorage.getItem("source");
const destination = localStorage.getItem("destination");
const date = localStorage.getItem("date");

// load flights from backend
async function loadFlights() {
    try {
        const res = await fetch("http://127.0.0.1:4000/search-flights", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ source, destination, date })
        });

        const data = await res.json();
        displayFlights(data);

    } catch (error) {
        console.log(error);
        container.innerHTML = "<h3>Error loading flights</h3>";
    }
}

// display flights
function displayFlights(flights) {
    container.innerHTML = "";

    if (flights.length === 0) {
        container.innerHTML = "<h3>No flights found</h3>";
        return;
    }

    flights.forEach(flight => {
        const div = document.createElement("div");
        div.classList.add("flight-card");

        div.innerHTML = `
            <div class="details">
                <h3>${flight.airline}</h3>
                <p>${flight.source} → ${flight.destination}</p>
                <p>Date: ${flight.departure_date}</p>
                <p>Time: ${flight.departure_time}</p>
                <p>Price: ₹${flight.price}</p>
            </div>
            <button onclick="bookFlight(${flight.id})">Book Ticket</button>
        `;
         localStorage.setItem('price',flight.price);
        container.appendChild(div);
    });
}

// store flight id and go to next page
function bookFlight(flightId) {
    localStorage.setItem("flight_id", flightId);
    window.location.href = "travellerdetailspage.html";
}

// load flights when page opens
loadFlights();