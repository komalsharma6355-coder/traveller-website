
let locations = [
    {
        name: "Maldives",
        img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=500&q=80",
        desc: "Relax in private villas over the crystal clear turquoise water.",
        price: 1500
    },
    {
        name: "Venice, Italy",
        img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=500&q=80",
        desc: "Discover the romantic charm of floating streets and Gondolas.",
        price: 1200
    },
    {
        name: "Santorini, Greece",
        img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=500&q=80",
        desc: "Stunning blue domes and world-famous sunset views.",
        price: 1800
    }
];

const container = document.getElementById('destination-container');


function renderCards() {
    container.innerHTML = "";
    locations.forEach(loc => {
        container.innerHTML += `
            <div class="card">
                <img src="${loc.img}" alt="${loc.name}">
                <div class="card-info">
                    <h3>${loc.name}</h3>
                    <p>${loc.desc}</p>
                    <span class="price">$${loc.price}</span>
                </div>
            </div>
        `;
    });
}


document.getElementById('admin-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const newLoc = {
        name: document.getElementById('place-name').value,
        img: document.getElementById('place-img').value,
        desc: document.getElementById('place-desc').value,
        price: document.getElementById('place-price').value
    };
    locations.push(newLoc);
    renderCards();
    this.reset();
    alert("New Destination Added!");
});


const serviceBoxes = document.querySelectorAll('.service-box');
serviceBoxes.forEach(box => {
    box.addEventListener('click', () => {
      
        serviceBoxes.forEach(b => b.classList.remove('active'));
       
        box.classList.add('active');
    });
});


document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thank you for reaching out! Our team will contact you shortly.");
    this.reset();
});


renderCards();