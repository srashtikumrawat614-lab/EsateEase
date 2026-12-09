
// Property Information
let properties = [
    {
        name: "Beautiful Family House",
        city: "Indore",
        type: "House",
        price: 4500000,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"
    },
    {
        name: "Modern Apartment",
        city: "Bhopal",
        type: "Apartment",
        price: 3500000,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    },
    {
        name: "Luxury House",
        city: "Pune",
        type: "House",
        price: 8500000,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
        name: "City Apartment",
        city: "Indore",
        type: "Apartment",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
    },
    {
        name: "Premium House",
        city: "Mumbai",
        type: "House",
        price: 9500000,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
    },
    {
        name: "Simple Apartment",
        city: "Bhopal",
        type: "Apartment",
        price: 4000000,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
    }
];

// Display Properties
function showProperties(list) {
    let output = "";

    list.forEach(function(property, index) {
        output += `
            <div class="card">
                <img src="${property.image}" alt="Property">
                <h3>${property.name}</h3>
                <p>City: ${property.city}</p>
                <p>Type: ${property.type}</p>
                <p>Price: ₹${property.price.toLocaleString("en-IN")}</p>
                <button onclick="showDetails(${index})">
                    View Details
                </button>
            </div>
        `;
    });

    document.getElementById("propertyList").innerHTML = output;

    document.getElementById("count").innerText =
        "Properties Found: " + list.length;

    document.getElementById("noResult").style.display =
        list.length === 0 ? "block" : "none";
}

// Search Properties
document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let city = document.getElementById("location").value.toLowerCase();
    let type = document.getElementById("type").value;
    let price = document.getElementById("price").value;

    let result = properties.filter(function(p) {
        return (
            p.city.toLowerCase().includes(city) &&
            (type === "All" || p.type === type) &&
            (price === "All" || p.price <= Number(price))
        );
    });

    showProperties(result);
});

// Show Property Details
function showDetails(index) {
    let p = properties[index];

    document.getElementById("detailTitle").innerText = p.name;
    document.getElementById("detailInfo").innerText =
        "City: " + p.city + " | Type: " + p.type +
        " | Price: ₹" + p.price.toLocaleString("en-IN");

    document.getElementById("details").showModal();
}

// Close Popup
document.getElementById("closeButton").addEventListener("click", function() {
    document.getElementById("details").close();
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("response").innerText =
        "Thank you " + name + "! Your message has been received.";

    this.reset();
});

// Show All Properties Initially
showProperties(properties);
