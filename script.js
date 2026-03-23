// ================= GLOBAL VARIABLES =================
let reservations = JSON.parse(localStorage.getItem('pickleballReservations')) || [];
let currentSection = 'home';

// ================= INITIALIZE APP =================
document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    setMinDate();
    updateDashboard();
    displayReservations();
    calculatePrice();
});

// ================= EVENT LISTENERS =================
function setupEventListeners() {

    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('href').substring(1);
            showSection(target);
        });
    });

    // Mobile Nav Toggle
    const navToggle = document.getElementById('navToggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }

    // Form Submit
    const form = document.getElementById('reservationForm');
    if (form) {
        form.addEventListener('submit', handleReservation);
    }

    // Inputs (safe check)
    const startTime = document.getElementById('startTime');
    const duration = document.getElementById('duration');
    const date = document.getElementById('date');
    const search = document.getElementById('searchInput');

    if (startTime) startTime.addEventListener('change', calculatePrice);
    if (duration) duration.addEventListener('change', calculatePrice);
    if (date) date.addEventListener('change', calculatePrice);
    if (search) search.addEventListener('input', filterReservations);
}

// ================= SET MIN DATE =================
function setMinDate() {
    const dateInput = document.getElementById('date');
    if (!dateInput) return;

    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
}

// ================= NAVIGATION =================
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });

    const target = document.getElementById(sectionId);
    if (target) target.style.display = 'block';

    currentSection = sectionId;
}

// ================= MOBILE NAV =================
function toggleMobileNav() {
    const nav = document.querySelector('.nav-links');
    if (nav) nav.classList.toggle('active');
}

// ================= HANDLE RESERVATION =================
function handleReservation(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const startTime = document.getElementById('startTime').value;
    const duration = document.getElementById('duration').value;

    if (!name || !date || !startTime || !duration) {
        alert("Please fill all fields!");
        return;
    }

    const newReservation = {
        id: Date.now(),
        name,
        date,
        startTime,
        duration,
        price: calculatePrice(true)
    };

    reservations.push(newReservation);

    localStorage.setItem('pickleballReservations', JSON.stringify(reservations));

    alert("Reservation Successfully Saved!");

    document.getElementById('reservationForm').reset();
    setMinDate();

    updateDashboard();
    displayReservations();
}

// ================= PRICE CALCULATION =================
function calculatePrice(returnValue = false) {
    const startTime = document.getElementById('startTime');
    const duration = document.getElementById('duration');
    const priceDisplay = document.getElementById('price');

    if (!startTime || !duration) return 0;

    const ratePerHour = 100; // You can change this
    const hours = parseInt(duration.value) || 0;

    const total = ratePerHour * hours;

    if (priceDisplay) {
        priceDisplay.textContent = "₱" + total;
    }

    if (returnValue) return total;
}

// ================= DASHBOARD =================
function updateDashboard() {
    const totalEl = document.getElementById('totalReservations');
    const todayEl = document.getElementById('todayReservations');

    if (!totalEl || !todayEl) return;

    totalEl.textContent = reservations.length;

    const today = new Date().toISOString().split('T')[0];
    const todayCount = reservations.filter(r => r.date === today).length;

    todayEl.textContent = todayCount;
}

// ================= DISPLAY RESERVATIONS =================
function displayReservations(data = reservations) {
    const table = document.getElementById('reservationTable');
    if (!table) return;

    table.innerHTML = "";

    data.forEach(r => {
        const row = `
            <tr>
                <td>${r.name}</td>
                <td>${r.date}</td>
                <td>${r.startTime}</td>
                <td>${r.duration} hr(s)</td>
                <td>₱${r.price}</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

// ================= SEARCH =================
function filterReservations() {
    const search = document.getElementById('searchInput').value.toLowerCase();

    const filtered = reservations.filter(r =>
        r.name.toLowerCase().includes(search) ||
        r.date.includes(search)
    );

    displayReservations(filtered);
}