/* ==========================================================================
   HOTEL AB PALACE - INTERACTIVE JAVASCRIPT APP ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- State Management ---
    const state = {
        currency: 'USD',
        exchangeRates: {
            USD: { symbol: '$', rate: 1.0 },
            EUR: { symbol: '€', rate: 0.92 },
            GBP: { symbol: '£', rate: 0.78 },
            AED: { symbol: 'د.إ ', rate: 3.67 }
        },
        currentFilter: 'all',
        booking: {
            suiteId: 'presidential',
            checkIn: '',
            checkOut: '',
            nights: 1,
            guests: 2,
            addOns: [],
            name: '',
            email: ''
        }
    };

    // --- Suite Inventory Database ---
    const suitesData = [
        {
            id: 'presidential',
            name: 'Presidential Palace Suite',
            category: 'presidential',
            basePriceUSD: 2400,
            image: 'assets/presidential.jpg',
            size: '280 m² / 3,013 sq ft',
            view: 'Panoramic City & Eiffel View',
            capacity: 'Up to 4 Guests',
            description: 'The pinnacle of luxury with hand-loomed silk tapestries, master marble bath, private grand piano, and 24/7 dedicated butler.',
            features: ['Private Butler', 'Helipad Access', 'Chandelier Salon', 'Jacuzzi Suite']
        },
        {
            id: 'ocean-villa',
            name: 'Oceanfront Royal Villa',
            category: 'ocean',
            basePriceUSD: 3100,
            image: 'assets/ocean_villa.jpg',
            size: '340 m² / 3,660 sq ft',
            view: 'Direct Turquoise Lagoon View',
            capacity: 'Up to 6 Guests',
            description: 'Overwater private villa with heated infinity pool, private beach access, outdoor rain shower, and butler deck.',
            features: ['Private Infinity Pool', 'Lagoon Overwater Deck', 'Chef Kitchen', 'Sunset Terrace']
        },
        {
            id: 'royal-exec',
            name: 'Royal Executive Suite',
            category: 'royal',
            basePriceUSD: 1650,
            image: 'assets/hero.jpg',
            size: '160 m² / 1,722 sq ft',
            view: 'Grand Royal Gardens View',
            capacity: 'Up to 2 Guests',
            description: 'Elegantly appointed executive residence featuring Italian leather seating, private library, and champagne bar.',
            features: ['Garden Balcony', 'Walk-in Closet', 'Hermès Amenities', 'Executive Lounge']
        },
        {
            id: 'spa-retreat',
            name: 'Wellness Spa Sanctuary Suite',
            category: 'spa',
            basePriceUSD: 1950,
            image: 'assets/spa.jpg',
            size: '190 m² / 2,045 sq ft',
            view: 'Courtyard & Hydrotherapy Pool',
            capacity: 'Up to 2 Guests',
            description: 'Integrated in-suite sauna, heated massage table, aromatic steam room, and complimentary daily spa treatments.',
            features: ['In-Suite Sauna', 'Private Steam Bath', 'Daily Spa Credits', 'Organic Teas']
        }
    ];

    // --- Guest Reviews Database ---
    const initialReviews = [
        {
            name: 'Sir Charles Sterling',
            location: 'London, United Kingdom',
            rating: 5,
            comment: 'Hotel AB Palace is simply in a class of its own. The personal butler service exceeded all expectations, and L’Orangerie dining was magnificent.'
        },
        {
            name: 'Princess Victoria von Hapsburg',
            location: 'Vienna, Austria',
            rating: 5,
            comment: 'The Oceanfront Villa offered absolute privacy and tranquility. Waking up to the lagoon sunset with private breakfast was unforgettable.'
        },
        {
            name: 'David & Evelyn Rothschild',
            location: 'New York, USA',
            rating: 5,
            comment: 'From the Rolls-Royce airport pickup to the spa hydrotherapy sanctuary, every detail is orchestrated with perfection.'
        }
    ];

    // --- Utility Functions ---
    function formatPrice(amountUSD) {
        const curr = state.exchangeRates[state.currency];
        const converted = Math.round(amountUSD * curr.rate);
        return `${curr.symbol}${converted.toLocaleString()}`;
    }

    function showToast(message, icon = 'fa-circle-check') {
        const toast = document.getElementById('toast-notification');
        const msgEl = document.getElementById('toast-message');
        const iconEl = document.getElementById('toast-icon');

        iconEl.className = `fa-solid ${icon} text-gold`;
        msgEl.textContent = message;

        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    // --- Render Suite Cards ---
    function renderSuites() {
        const grid = document.getElementById('suites-grid');
        grid.innerHTML = '';

        const filtered = state.currentFilter === 'all' 
            ? suitesData 
            : suitesData.filter(s => s.category === state.currentFilter);

        filtered.forEach(suite => {
            const card = document.createElement('div');
            card.className = 'suite-card glass-panel';
            card.innerHTML = `
                <div class="suite-img-box">
                    <img src="${suite.image}" alt="${suite.name}">
                    <span class="suite-tag">${suite.category.toUpperCase()}</span>
                </div>
                <div class="suite-content">
                    <h3 class="suite-title">${suite.name}</h3>
                    <div class="suite-meta">
                        <span><i class="fa-solid fa-ruler-combined text-gold"></i> ${suite.size}</span>
                        <span><i class="fa-solid fa-users text-gold"></i> ${suite.capacity}</span>
                    </div>
                    <p class="suite-desc">${suite.description}</p>
                    <div class="suite-features">
                        ${suite.features.map(f => `<span class="feature-pill"><i class="fa-solid fa-gem text-gold"></i> ${f}</span>`).join('')}
                    </div>
                    <div class="suite-footer">
                        <div class="suite-price-box">
                            <span class="price">${formatPrice(suite.basePriceUSD)}</span>
                            <span class="period">/ night</span>
                        </div>
                        <button class="btn btn-gold btn-sm reserve-suite-btn" data-suite-id="${suite.id}">
                            <i class="fa-solid fa-calendar-plus"></i> Book Suite
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        // Attach Suite Booking Button Listeners
        document.querySelectorAll('.reserve-suite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-suite-id');
                openBookingModal(id);
            });
        });
    }

    // --- Render Reviews ---
    function renderReviews(reviewsArray) {
        const container = document.getElementById('reviews-container');
        container.innerHTML = '';

        reviewsArray.forEach(rev => {
            const card = document.createElement('div');
            card.className = 'review-card glass-panel';
            const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
            const initials = rev.name.split(' ').map(n => n[0]).join('').substring(0, 2);

            card.innerHTML = `
                <div class="review-stars">${stars}</div>
                <p class="review-text">"${rev.comment}"</p>
                <div class="review-author">
                    <div class="author-avatar">${initials}</div>
                    <div>
                        <span class="author-name">${rev.name}</span>
                        <span class="author-location"><i class="fa-solid fa-location-dot"></i> ${rev.location}</span>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // --- Currency Switcher Engine ---
    const currencySelect = document.getElementById('currency-select');
    currencySelect.addEventListener('change', (e) => {
        state.currency = e.target.value;
        renderSuites();
        updateAddonPricesDisplay();
        calculateModalPrice();
        showToast(`Currency changed to ${state.currency}`);
    });

    function updateAddonPricesDisplay() {
        document.querySelectorAll('.addon-val').forEach(el => {
            const base = parseFloat(el.getAttribute('data-base'));
            el.textContent = formatPrice(base);
        });
    }

    // --- Category Filter Listener ---
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.currentFilter = e.target.getAttribute('data-filter');
            renderSuites();
        });
    });

    // --- Booking Modal Logic ---
    const bookingModal = document.getElementById('booking-modal');
    const openBookingBtn = document.getElementById('open-booking-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const suiteSelect = document.getElementById('modal-suite-select');

    // Populate Select Options
    function populateSuiteSelect() {
        suiteSelect.innerHTML = '';
        suitesData.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = `${s.name} (${formatPrice(s.basePriceUSD)}/night)`;
            suiteSelect.appendChild(opt);
        });
    }

    function openBookingModal(suiteId = 'presidential') {
        populateSuiteSelect();
        suiteSelect.value = suiteId;
        
        // Set Default Dates (Today & Tomorrow)
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 2);

        document.getElementById('modal-checkin').value = today.toISOString().split('T')[0];
        document.getElementById('modal-checkout').value = tomorrow.toISOString().split('T')[0];

        bookingModal.classList.add('active');
        calculateModalPrice();
    }

    openBookingBtn.addEventListener('click', () => openBookingModal());
    closeModalBtn.addEventListener('click', () => bookingModal.classList.remove('active'));
    document.getElementById('open-dining-reserve-btn').addEventListener('click', () => {
        openBookingModal();
        showToast('Specify Dining Add-on in booking options', 'fa-utensils');
    });

    // --- Real-time Booking Price Calculator ---
    function calculateModalPrice() {
        const selectedId = suiteSelect.value || 'presidential';
        const suite = suitesData.find(s => s.id === selectedId);
        if (!suite) return;

        const checkInVal = document.getElementById('modal-checkin').value;
        const checkOutVal = document.getElementById('modal-checkout').value;

        let nights = 1;
        if (checkInVal && checkOutVal) {
            const d1 = new Date(checkInVal);
            const d2 = new Date(checkOutVal);
            const diffTime = d2 - d1;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            nights = diffDays > 0 ? diffDays : 1;
        }

        document.getElementById('calc-nights').textContent = nights;

        // Base Room Cost
        const roomSubtotalUSD = suite.basePriceUSD * nights;

        // Add-Ons Cost
        let addonsSubtotalUSD = 0;
        document.querySelectorAll('.addon-checkbox:checked').forEach(cb => {
            const price = parseFloat(cb.getAttribute('data-price'));
            if (cb.value === 'butler' || cb.value === 'dining') {
                addonsSubtotalUSD += price * nights;
            } else {
                addonsSubtotalUSD += price;
            }
        });

        const taxUSD = (roomSubtotalUSD + addonsSubtotalUSD) * 0.10;
        const grandTotalUSD = roomSubtotalUSD + addonsSubtotalUSD + taxUSD;

        document.getElementById('calc-room-subtotal').textContent = formatPrice(roomSubtotalUSD);
        document.getElementById('calc-addons-subtotal').textContent = formatPrice(addonsSubtotalUSD);
        document.getElementById('calc-tax').textContent = formatPrice(taxUSD);
        document.getElementById('calc-grand-total').textContent = formatPrice(grandTotalUSD);

        state.booking = {
            suite,
            nights,
            checkIn: checkInVal,
            checkOut: checkOutVal,
            grandTotalUSD
        };
    }

    // Attach listeners to input triggers
    suiteSelect.addEventListener('change', calculateModalPrice);
    document.getElementById('modal-checkin').addEventListener('change', calculateModalPrice);
    document.getElementById('modal-checkout').addEventListener('change', calculateModalPrice);
    document.querySelectorAll('.addon-checkbox').forEach(cb => cb.addEventListener('change', calculateModalPrice));

    // --- Booking Form Submit ---
    const bookingForm = document.getElementById('booking-form');
    const receiptModal = document.getElementById('receipt-modal');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('modal-name').value;
        const email = document.getElementById('modal-email').value;
        const refCode = `AB-PALACE-2026-${Math.floor(1000 + Math.random() * 9000)}`;

        document.getElementById('receipt-ref-code').textContent = `REF: ${refCode}`;

        const bodyContent = document.getElementById('receipt-body-content');
        bodyContent.innerHTML = `
            <div class="receipt-item">
                <span>Guest Name:</span>
                <strong>${name}</strong>
            </div>
            <div class="receipt-item">
                <span>Email Address:</span>
                <strong>${email}</strong>
            </div>
            <div class="receipt-item">
                <span>Selected Residence:</span>
                <strong>${state.booking.suite.name}</strong>
            </div>
            <div class="receipt-item">
                <span>Check-In Date:</span>
                <strong>${state.booking.checkIn}</strong>
            </div>
            <div class="receipt-item">
                <span>Check-Out Date:</span>
                <strong>${state.booking.checkOut} (${state.booking.nights} Nights)</strong>
            </div>
            <div class="receipt-item">
                <span>Total Amount Paid:</span>
                <strong class="text-gold">${formatPrice(state.booking.grandTotalUSD)}</strong>
            </div>
            <div class="receipt-item">
                <span>Status:</span>
                <strong style="color: #48BB78;"><i class="fa-solid fa-shield-check"></i> Confirmed & Paid</strong>
            </div>
        `;

        bookingModal.classList.remove('active');
        receiptModal.classList.add('active');
        showToast('Reservation receipt generated!', 'fa-circle-check');
    });

    document.getElementById('close-receipt-btn').addEventListener('click', () => receiptModal.classList.remove('active'));
    document.getElementById('done-receipt-btn').addEventListener('click', () => receiptModal.classList.remove('active'));

    // --- Hero Search Bar Form Listener ---
    document.getElementById('hero-search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const checkin = document.getElementById('hero-checkin').value;
        const checkout = document.getElementById('hero-checkout').value;
        const category = document.getElementById('hero-category').value;

        if (category !== 'all') {
            state.currentFilter = category;
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-filter') === category);
            });
            renderSuites();
        }

        document.getElementById('suites').scrollIntoView({ behavior: 'smooth' });
        showToast('Displaying available suites for your selected dates');
    });

    // --- 360 Gallery & Virtual Tour Switcher ---
    document.querySelectorAll('.gallery-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const imgSrc = e.currentTarget.getAttribute('data-img');
            const title = e.currentTarget.getAttribute('data-title');

            const activeImg = document.getElementById('gallery-active-img');
            activeImg.style.opacity = 0;

            setTimeout(() => {
                activeImg.src = imgSrc;
                document.getElementById('gallery-caption-text').textContent = title;
                activeImg.style.opacity = 1;
            }, 250);
        });
    });

    // --- Review Form Submit ---
    document.getElementById('add-review-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('review-name').value;
        const location = document.getElementById('review-location').value;
        const rating = parseInt(document.getElementById('review-rating').value);
        const comment = document.getElementById('review-comment').value;

        initialReviews.unshift({ name, location, rating, comment });
        renderReviews(initialReviews);

        document.getElementById('add-review-form').reset();
        showToast('Thank you! Your verified review has been posted.', 'fa-star');
    });

    // --- FAQ Accordion Toggles ---
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
        });
    });

    // --- Initialize App ---
    renderSuites();
    renderReviews(initialReviews);
    updateAddonPricesDisplay();

    // Default dates for Hero Form
    const today = new Date();
    const future = new Date(today);
    future.setDate(future.getDate() + 3);
    document.getElementById('hero-checkin').value = today.toISOString().split('T')[0];
    document.getElementById('hero-checkout').value = future.toISOString().split('T')[0];
});
