document.addEventListener('DOMContentLoaded', function() {
    const supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const bookBtns = document.querySelectorAll('.book-btn');
    const bookingModal = document.getElementById('bookingModal');
    const bookingClose = document.querySelectorAll('.booking-close');
    const contactForm = document.getElementById('contactForm');
    const bookingForm = document.getElementById('bookingForm');
    const bookingRoomName = document.getElementById('bookingRoomName');
    const bookingRoomPrice = document.getElementById('bookingRoomPrice');
    const bookingRoomDisplay = document.getElementById('bookingRoomDisplay');
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const unitPrice = document.getElementById('unitPrice');
    const nightsCount = document.getElementById('nightsCount');
    const totalPrice = document.getElementById('totalPrice');
    const dateConflictMsg = document.getElementById('dateConflictMsg');
    const bookingSubmitBtn = document.getElementById('bookingSubmitBtn');
    const heroSlides = document.getElementById('heroSlides');
    const heroDots = document.getElementById('heroDots');
    const attractionGrid = document.getElementById('attractionGrid');
    const attractionModal = document.getElementById('attractionModal');
    const attractionModalBody = document.getElementById('attractionModalBody');
    const attrClose = document.querySelector('.attr-close');

    let existingBookings = [];
    let fpCheckIn, fpCheckOut;
    let heroInterval;

    const HERO_BG = [
        { bg: 'url(images/背景1.jpg) center/cover' },
        { bg: 'url(images/背景2.jpg) center/cover' },
        { bg: 'url(images/背景3.jpg) center/cover' },
        { bg: 'url(images/背景4.jpg) center/cover' }
    ];

    HERO_BG.forEach((_, i) => {
        const slide = document.createElement('div');
        slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
        slide.style.background = HERO_BG[i].bg;
        heroSlides.appendChild(slide);

        const dot = document.createElement('span');
        dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
        dot.dataset.index = i;
        dot.addEventListener('click', () => goToSlide(i));
        heroDots.appendChild(dot);
    });

    let currentSlide = 0;

    function goToSlide(index) {
        const slides = heroSlides.querySelectorAll('.hero-slide');
        const dots = heroDots.querySelectorAll('.hero-dot');
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % HERO_BG.length;
        goToSlide(next);
    }

    function startHeroCarousel() {
        stopHeroCarousel();
        heroInterval = setInterval(nextSlide, 5000);
    }

    function stopHeroCarousel() {
        if (heroInterval) { clearInterval(heroInterval); heroInterval = null; }
    }

    startHeroCarousel();

    Object.keys(ATTRACTION_DATA).forEach(name => {
        const attr = ATTRACTION_DATA[name];
        const card = document.createElement('div');
        card.className = 'attraction-card';
        card.innerHTML = `
            <div class="attraction-image" style="background:${attr.image.bg};">
                <span>${attr.image.label}</span>
            </div>
            <div class="attraction-info">
                <h3>${name}</h3>
                <p class="attraction-subtitle">${attr.subtitle}</p>
                <p class="attraction-desc">${attr.description}</p>
            </div>
        `;
        card.addEventListener('click', () => openAttractionModal(name));
        attractionGrid.appendChild(card);
    });

    function openAttractionModal(name) {
        const attr = ATTRACTION_DATA[name];
        attractionModalBody.innerHTML = `
            <div class="attr-modal-header" style="background-color:${attr.image.bg};">
                <span>${attr.image.label}</span>
            </div>
            <div class="attr-modal-info">
                <h3>${name}</h3>
                <p class="attr-subtitle">${attr.subtitle}</p>
                <p class="attr-detail">${attr.detail}</p>
            </div>
        `;
        attractionModal.classList.add('active');
    }

    attrClose.addEventListener('click', () => attractionModal.classList.remove('active'));
    attractionModal.addEventListener('click', function(e) {
        if (e.target === this) this.classList.remove('active');
    });

    async function openBookingModal(roomName) {
        const room = ROOM_DATA[roomName];
        if (!room) return;

        bookingRoomName.value = roomName;
        bookingRoomPrice.value = room.price;
        bookingRoomDisplay.textContent = '房型：' + roomName;
        dateConflictMsg.style.display = 'none';
        bookingSubmitBtn.disabled = false;
        updatePriceSummary(room.price);

        existingBookings = [];
        try {
            const { data, error } = await supabase
                .from('bookings')
                .select('check_in, check_out')
                .eq('room_name', roomName);
            if (!error && data) {
                existingBookings = data;
            }
        } catch (err) {
            console.error('Failed to fetch bookings:', err);
        }

        const disabledRanges = existingBookings.map(bk => {
            const end = new Date(bk.check_out);
            end.setDate(end.getDate() - 1);
            return { from: bk.check_in, to: end.toISOString().split('T')[0] };
        });

        const today = new Date().toISOString().split('T')[0];
        const fpConfig = {
            dateFormat: 'Y-m-d',
            minDate: today,
            disable: disabledRanges,
            locale: { firstDayOfWeek: 1 },
            onChange: function(selectedDates, dateStr) {
                if (this === fpCheckIn) {
                    fpCheckOut.set('minDate', dateStr);
                    if (fpCheckOut.selectedDates.length && fpCheckOut.selectedDates[0] <= selectedDates[0]) {
                        fpCheckOut.clear();
                    }
                }
                const price = parseInt(bookingRoomPrice.value) || 0;
                updatePriceSummary(price);
                validateDateConflict(
                    fpCheckIn ? fpCheckIn.input.value : '',
                    fpCheckOut ? fpCheckOut.input.value : ''
                );
            }
        };

        if (fpCheckIn) fpCheckIn.destroy();
        if (fpCheckOut) fpCheckOut.destroy();
        fpCheckIn = flatpickr(checkIn, { ...fpConfig });
        fpCheckOut = flatpickr(checkOut, { ...fpConfig });

        bookingModal.classList.add('active');
        setTimeout(() => {
            if (fpCheckIn) fpCheckIn.reposition();
            if (fpCheckOut) fpCheckOut.reposition();
        }, 100);
    }

    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    bookBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const roomName = this.getAttribute('data-room');
            openBookingModal(roomName);
        });
    });

    const urlParams = new URLSearchParams(window.location.search);
    const bookParam = urlParams.get('book');
    if (bookParam && ROOM_DATA[bookParam]) {
        setTimeout(() => openBookingModal(bookParam), 500);
    }

    function updatePriceSummary(price) {
        const cin = checkIn.value;
        const cout = checkOut.value;
        unitPrice.textContent = '¥' + price;

        if (cin && cout && cout > cin) {
            const nights = Math.ceil((new Date(cout) - new Date(cin)) / (1000 * 60 * 60 * 24));
            nightsCount.textContent = nights + ' 晚';
            totalPrice.textContent = '¥' + (price * nights);
        } else {
            nightsCount.textContent = '0 晚';
            totalPrice.textContent = '¥0';
        }
    }

    function validateDateConflict(cin, cout) {
        if (!cin || !cout || !existingBookings.length) {
            dateConflictMsg.style.display = 'none';
            bookingSubmitBtn.disabled = false;
            return false;
        }
        const selectedStart = new Date(cin);
        const selectedEnd = new Date(cout);

        for (const bk of existingBookings) {
            const bkStart = new Date(bk.check_in);
            const bkEnd = new Date(bk.check_out);
            if (selectedStart < bkEnd && selectedEnd > bkStart) {
                dateConflictMsg.style.display = 'block';
                dateConflictMsg.style.background = '#fff0f0';
                dateConflictMsg.style.color = '#d32f2f';
                dateConflictMsg.style.border = '1px solid #ffcdd2';
                dateConflictMsg.textContent = '该日期范围内已有预订，请选择其他日期';
                bookingSubmitBtn.disabled = true;
                return true;
            }
        }

        dateConflictMsg.style.display = 'none';
        bookingSubmitBtn.disabled = false;
        return false;
    }

    bookingClose.forEach(btn => {
        btn.addEventListener('click', function() {
            bookingModal.classList.remove('active');
            if (fpCheckIn) { fpCheckIn.destroy(); fpCheckIn = null; }
            if (fpCheckOut) { fpCheckOut.destroy(); fpCheckOut = null; }
        });
    });

    bookingModal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
            if (fpCheckIn) { fpCheckIn.destroy(); fpCheckIn = null; }
            if (fpCheckOut) { fpCheckOut.destroy(); fpCheckOut = null; }
        }
    });

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const btn = this.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = '提交中...';

        const formData = new FormData(this);
        try {
            const { error } = await supabase.from('contacts').insert({
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email') || null,
                message: formData.get('message')
            });
            if (error) throw error;
            alert('感谢您的留言！我们会尽快与您联系。');
            this.reset();
        } catch (err) {
            alert('提交失败，请稍后重试。');
            console.error(err);
        } finally {
            btn.disabled = false;
            btn.textContent = '发送留言';
        }
    });

    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        if (validateDateConflict(checkIn.value, checkOut.value)) {
            return;
        }

        const btn = this.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = '提交中...';

        const formData = new FormData(this);
        try {
            const checkInDate = formData.get('check_in');
            const checkOutDate = formData.get('check_out');
            const nights = Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24));
            const { error } = await supabase.from('bookings').insert({
                room_name: formData.get('room_name'),
                room_price: parseInt(formData.get('room_price')),
                guest_name: formData.get('guest_name'),
                guest_phone: formData.get('guest_phone'),
                check_in: checkInDate,
                check_out: checkOutDate,
                nights: nights,
                total_price: parseInt(formData.get('room_price')) * nights
            });
            if (error) throw error;
            alert('预订咨询已提交！我们将尽快与您联系确认。');
            this.reset();
            dateConflictMsg.style.display = 'none';
            bookingModal.classList.remove('active');
        } catch (err) {
            alert('提交失败，请稍后重试。');
            console.error(err);
        } finally {
            btn.disabled = false;
            btn.textContent = '提交预订';
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
