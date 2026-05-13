const STORAGE_KEY = "barbeariaApexBookings";
const ADMIN_PASSWORD = "barbeiro123";
const WORKING_HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

const bookingForm = document.getElementById('bookingForm');
const bookingDate = document.getElementById('bookingDate');
const bookingTime = document.getElementById('bookingTime');
const timeGrid = document.getElementById('timeGrid');
const timesList = document.getElementById('timesList');
const bookingMessage = document.getElementById('bookingMessage');
const selectedTimeLabel = document.getElementById('selectedTimeLabel');
const barberLoginForm = document.getElementById('barberLoginForm');
const barberLoginPanel = document.getElementById('barberLoginPanel');
const barberDashboard = document.getElementById('barberDashboard');
const barberLogout = document.getElementById('barberLogout');
const bookingList = document.getElementById('bookingList');
const totalBookings = document.getElementById('totalBookings');
const todayBookings = document.getElementById('todayBookings');

let bookings = [];
let selectedTime = '';
let messageTimeout = null;

function formatDate(date) {
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDateValue(date) {
    return date.toISOString().split('T')[0];
}

function loadBookings() {
    try {
        bookings = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        bookings = [];
    }
}

function saveBookings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function createDateOptions() {
    const today = new Date();
    bookingDate.innerHTML = '';
    for (let i = 0; i < 10; i += 1) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const option = document.createElement('option');
        option.value = formatDateValue(date);
        option.textContent = `${formatDate(date)}${i === 0 ? ' (hoje)' : ''}`;
        bookingDate.appendChild(option);
    }
}

function getBookingsForDate(dateValue) {
    return bookings.filter((booking) => booking.date === dateValue);
}

function clearSelectedTime() {
    selectedTime = '';
    bookingTime.value = '';
    selectedTimeLabel.textContent = 'Nenhum horário selecionado';
    document.querySelectorAll('.time-slot').forEach((slot) => {
        slot.classList.remove('selected');
        slot.setAttribute('aria-selected', 'false');
    });
}

function renderTimeGrid() {
    const selectedDate = bookingDate.value;
    const todaysBookings = getBookingsForDate(selectedDate);
    timeGrid.innerHTML = '';
    clearSelectedTime();

    WORKING_HOURS.forEach((hour) => {
        const booked = todaysBookings.some((booking) => booking.time === hour);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'time-slot';
        button.dataset.time = hour;
        button.setAttribute('role', 'option');
        button.innerHTML = `<span>${hour}</span><small>${booked ? 'Indisponível' : 'Disponível'}</small>`;
        if (booked) {
            button.classList.add('booked');
            button.disabled = true;
        } else {
            button.addEventListener('click', () => selectTimeSlot(hour, button));
        }
        timeGrid.appendChild(button);
    });
}

function selectTimeSlot(hour, element) {
    if (!hour || element.classList.contains('booked')) return;
    selectedTime = hour;
    bookingTime.value = hour;
    selectedTimeLabel.textContent = `Horário selecionado: ${hour}`;
    document.querySelectorAll('.time-slot').forEach((slot) => {
        const isSelected = slot.dataset.time === hour;
        slot.classList.toggle('selected', isSelected);
        slot.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
}

function renderTimesList() {
    const selectedDate = bookingDate.value;
    const todaysBookings = getBookingsForDate(selectedDate);
    timesList.innerHTML = '';

    WORKING_HOURS.forEach((hour) => {
        const booked = todaysBookings.some((booking) => booking.time === hour);
        const item = document.createElement('div');
        item.className = `time-item${booked ? ' booked' : ''}`;
        item.innerHTML = `<span>${hour}</span><span>${booked ? 'Indisponível' : 'Disponível'}</span>`;
        timesList.appendChild(item);
    });
}

function updateBookingSummary() {
    totalBookings.textContent = bookings.length;
    const today = formatDateValue(new Date());
    todayBookings.textContent = getBookingsForDate(today).length;
    renderBookingCards();
}

function renderBookingCards() {
    if (!bookingList) return;
    if (!bookings.length) {
        bookingList.innerHTML = '<p class="note">Nenhum agendamento registrado ainda.</p>';
        return;
    }
    const sorted = [...bookings].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    bookingList.innerHTML = sorted.map((booking, index) => `
            <article class="booking-card" data-index="${index}">
                <strong>${booking.clientName}</strong>
                <p>Data: ${booking.date} | Horário: ${booking.time}</p>
                <p>Telefone: ${booking.clientPhone}</p>
                <p>Serviço: ${booking.service}</p>
                <button class="btn btn-outline cancel-booking" data-index="${index}">Cancelar</button>
            </article>
        `).join('');
}

function showMessage(text, color = '#d7a84b') {
    bookingMessage.textContent = text;
    bookingMessage.style.color = color;
    if (messageTimeout) {
        clearTimeout(messageTimeout);
    }
    messageTimeout = setTimeout(() => {
        bookingMessage.textContent = '';
    }, 6000);
}

bookingDate.addEventListener('change', () => {
    renderTimeGrid();
    renderTimesList();
});

bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const clientName = form.clientName.value.trim();
    const clientPhone = form.clientPhone.value.trim();
    const date = form.bookingDate.value;
    const time = bookingTime.value;

    if (!clientName || !clientPhone || !date || !time) {
        showMessage('Preencha todos os campos e selecione um horário disponível.', '#ffb56d');
        return;
    }

    const alreadyBooked = bookings.some((booking) => booking.date === date && booking.time === time);
    if (alreadyBooked) {
        showMessage('Este horário já está ocupado. Escolha outro horário.', '#ffb56d');
        renderTimeGrid();
        renderTimesList();
        return;
    }

    bookings.push({ clientName, clientPhone, date, time, service: 'Corte ou Barba' });
    saveBookings();
    showMessage('Agendamento confirmado! Horário reservado.', '#d7a84b');
    form.reset();
    clearSelectedTime();
    createDateOptions();
    renderTimeGrid();
    renderTimesList();
    updateBookingSummary();
});

barberLoginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const password = event.target.barberPassword.value;
    if (password === ADMIN_PASSWORD) {
        barberLoginPanel.classList.add('hidden');
        barberDashboard.classList.remove('hidden');
        updateBookingSummary();
        event.target.reset();
    } else {
        alert('Senha incorreta. Tente novamente.');
    }
});

barberLogout.addEventListener('click', () => {
    barberDashboard.classList.add('hidden');
    barberLoginPanel.classList.remove('hidden');
});

document.addEventListener('click', (event) => {
    if (event.target.classList.contains('cancel-booking')) {
        const index = event.target.dataset.index;
        if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
            bookings.splice(index, 1);
            saveBookings();
            updateBookingSummary();
            renderBookingCards();
        }
    }
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const form = event.target;
        const name = form.contactName.value.trim();
        const email = form.contactEmail.value.trim();
        const message = form.contactMessage.value.trim();

        if (!name || !email || !message) {
            showContactMessage('Preencha todos os campos.', '#ffb56d');
            return;
        }

        // Simulação de envio
        showContactMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', '#d7a84b');
        form.reset();
    });
}

function showContactMessage(text, color = '#d7a84b') {
    const contactMessageResponse = document.getElementById('contactMessageResponse');
    if (contactMessageResponse) {
        contactMessageResponse.textContent = text;
        contactMessageResponse.style.color = color;
        setTimeout(() => {
            contactMessageResponse.textContent = '';
        }, 6000);
    }
}

function init() {
    loadBookings();
    createDateOptions();
    renderTimeGrid();
    renderTimesList();
    updateBookingSummary();
}

init();
