document.addEventListener('DOMContentLoaded', () => {
    // === 1. Initialize AOS Animations ===
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true, offset: 50 });
    }

    // === 2. Mobile Side Drawer Toggle ===
    const menuToggle = document.querySelector('.menu-toggle');
    const sideDrawer = document.getElementById('sideDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const closeDrawerBtn = document.querySelector('.close-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-links a');

    function openDrawer() {
        sideDrawer.classList.add('open');
        drawerOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        sideDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    drawerLinks.forEach(link => { link.addEventListener('click', closeDrawer); });

    // === 3. Header Shrink on Scroll (Pill Header) ===
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    // === 4. Active State for Navigation ===
    const sections = document.querySelectorAll('section');
    const desktopNavItems = document.querySelectorAll('.desktop-nav a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (pageYOffset >= (section.offsetTop - 200)) current = section.getAttribute('id');
        });
        desktopNavItems.forEach(item => {
            item.classList.remove('active');
            if (current && item.getAttribute('href')?.includes(current)) item.classList.add('active');
        });
    });

    // === 5. Product Data Ingestion & Rendering (Minimalist Format) ===
    const productsData = [
        { id: 'xtreme-125r', name: 'XTREME 125R', category: 'motorcycle', cc: '124.7cc', power: '11.4 BHP', tank: '10 L', feature: '0-60 in 5.7s', image: 'https://d2ki7eiqd260sq.cloudfront.net/xtreme-125rdacf0ca3-61c2-4a55-ba85-0ff8282ec814.png', popular: true },
        { id: 'xtreme-160r-4v', name: 'XTREME 160R 4V', category: 'motorcycle', cc: '163.2cc', power: '16.9 Ps', tank: '12 L', feature: 'Panic Brake Alert', image: 'https://d2ki7eiqd260sq.cloudfront.net/xtreme_160r_4vb8dde960-3dcd-4fc5-9fcf-f0f0fbe64381.png', popular: true },
        { id: 'pleasure-xtec', name: 'PLEASURE+ XTEC', category: 'scooter', cc: '110.9cc', power: '8 BHP', tank: '4.8 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/Pleasure-plus-xtec-nav764d9e0a-41f3-4537-870d-be3332380728.png', popular: true },
        { id: 'super-splendor-xtec', name: 'SUPER SPLENDOR XTEC', category: 'motorcycle', cc: '124.7cc', power: '10.7 BHP', tank: '12 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/super-splendor-xtec712a626e-f2ec-4726-be82-276d597f527d.png', popular: false },
        { id: 'hf-100', name: 'HF 100', category: 'motorcycle', cc: '97.2cc', power: '5.9 kW', tank: '9.1 L', feature: 'FI Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/hf-100c199f01a-d405-4535-b1c3-87aad515de99.png', popular: false },
        { id: 'xpulse-200-4v', name: 'XPULSE 200 4V', category: 'motorcycle', cc: '199.6cc', power: '18.9 BHP', tank: '13 L', feature: 'Adjustable Front & Rear', image: 'https://d2ki7eiqd260sq.cloudfront.net/xpulse-200-4va9e8b5bf-3a00-4771-87d6-2885ab991bf2.png', popular: true },
        { id: 'destini-prime', name: 'DESTINI PRIME', category: 'scooter', cc: '124.6cc', power: '9 BHP', tank: '5 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/destini-prime6a4906a1-1083-45b2-9d9b-6f8d7722f6dc.png', popular: false },
        { id: 'glamour-x', name: 'GLAMOUR X', category: 'motorcycle', cc: '124.7cc', power: '8.5 kW', tank: '10 L', feature: 'AERA Tech', image: 'https://d2ki7eiqd260sq.cloudfront.net/glamour-x-navigation519c03bb-0076-409f-8a26-f7a3f666014d.png', popular: false },
        { id: 'glamour-xtec', name: 'GLAMOUR XTEC', category: 'motorcycle', cc: '124.7cc', power: '8 BHP', tank: '10 L', feature: 'Bluetooth Nav', image: 'https://d2ki7eiqd260sq.cloudfront.net/glamour-xtecc75a8ba4-253a-488a-a76f-172dbc710768.png', popular: false },
        { id: 'splendor-plus', name: 'SPLENDOR +', category: 'motorcycle', cc: '97.2 cc', power: '5.9 kW', tank: '9.8 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/splendor-plus-nav23f46658-05d8-4b08-bbe8-d4e649ae8f66.png', popular: true },
        { id: 'glamour', name: 'GLAMOUR', category: 'motorcycle', cc: '124.7cc', power: '7.75 kW', tank: '10 L', feature: '65 kmpl Mileage', image: 'https://d2ki7eiqd260sq.cloudfront.net/glamourf3d25d9a-6dbb-4d95-8643-45e0ad8a0295.png', popular: false },
        { id: 'splendor-plus-xtec', name: 'SPLENDOR+ XTEC', category: 'motorcycle', cc: '97.2cc', power: '5.9 kW', tank: '9.8 L', feature: 'Bluetooth', image: 'https://d2ki7eiqd260sq.cloudfront.net/splendor-plus-xtec-nav8fae3bf6-c000-4ed2-9120-2eb152bbbadf.png', popular: false },
        { id: 'xtreme-160r', name: 'XTREME 160R', category: 'motorcycle', cc: '163.2cc', power: '15 Ps', tank: '12 L', feature: 'Drag Timer', image: 'https://d2ki7eiqd260sq.cloudfront.net/xtreme_160rc74da772-4248-4106-9bc3-4078dfe1ef4c.png', popular: false },
        { id: 'hf-deluxe', name: 'HF DELUXE', category: 'motorcycle', cc: '97.2cc', power: '5.9 kW', tank: '9.6 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/hf-deluxee1f1ccbf-c660-42e1-a0f9-432bb8aee11d.png', popular: false },
        { id: 'xoom-125', name: 'XOOM 125', category: 'scooter', cc: '124.6cc', power: '9.8 BHP', tank: '5 L', feature: 'TBT Navigation', image: 'https://d2ki7eiqd260sq.cloudfront.net/xoom_12524ee6a46-5931-4003-97cc-bbd3b6c07a62.png', popular: true },
        { id: 'splendor-plus-xtec-2', name: 'SPLENDOR+ XTEC 2.0', category: 'motorcycle', cc: '97.2cc', power: '5.9 kW', tank: '9.8 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/splendorplus_xtec_2-0a0f3af5d-0f86-4480-9ea8-432ba5f6badb.png', popular: false },
        { id: 'destini-125', name: 'DESTINI 125', category: 'scooter', cc: '124.6cc', power: '9 BHP', tank: '5.3 L', feature: 'Auto-Cancel Winkers', image: 'https://d2ki7eiqd260sq.cloudfront.net/download-7-764ce87f-9a04-44b6-a439-74b18ac9173f.png', popular: false },
        { id: 'xoom', name: 'XOOM', category: 'scooter', cc: '110.9cc', power: '8.05 BHP', tank: '5.2 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/xoomeaf005d5-fa57-456b-a19b-d44dcfb6dd8a.png', popular: false },
        { id: 'passion-plus', name: 'PASSION +', category: 'motorcycle', cc: '97.2cc', power: '5.9 kW', tank: '11 L', feature: 'i3S Technology', image: 'https://d2ki7eiqd260sq.cloudfront.net/final-passion-new8ce227b0-18e8-42a9-a44b-b3b81c8db900.png', popular: false }
    ];

    const productGrid = document.getElementById('productGrid');
    const modelSelect = document.getElementById('modelSelect');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProducts(filter) {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        let delay = 0;

        productsData.forEach((product, idx) => {
            // Display only top 6 for minimalist front page if 'all' is selected to keep it clean
            if (idx > 5 && filter == 'all') return;

            if (filter === 'all' || product.category === filter) {
                const badgeHtml = product.popular ? `<span class="p-badge">Popular</span>` : '';

                const card = document.createElement('div');
                card.className = 'p-card-min';
                card.setAttribute('data-aos', 'fade-up');
                card.setAttribute('data-aos-delay', delay.toString());

                card.innerHTML = `
                    <div class="p-min-img">
                        <img src="${product.image}" loading="lazy" alt="${product.name}">
                        ${badgeHtml}
                    </div>
                    <div class="p-min-data">
                        <h3>${product.name}</h3>
                        <div class="p-specs">
                            <span><i class="fa-solid fa-gauge-simple-high"></i> ${product.cc}</span>
                            <span><i class="fa-solid fa-bolt"></i> ${product.power}</span>
                        </div>
                        <a href="#enquiry" class="btn-min-line" onclick="window.selectModel('${product.id}')">Enquire</a>
                    </div>
                `;
                productGrid.appendChild(card);
                delay += 50;
            }
        });

        if (typeof AOS !== 'undefined') setTimeout(() => AOS.refresh(), 100);
    }

    // Filter Button Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.getAttribute('data-filter'));
        });
    });

    // Initial render
    renderProducts('all');

    // Populate Select options dynamically
    if (modelSelect) {
        productsData.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = product.name;
            modelSelect.appendChild(option);
        });
        // Add "Other" option 
        const otherOption = document.createElement('option');
        otherOption.value = 'other';
        otherOption.textContent = 'Other / Not sure';
        modelSelect.appendChild(otherOption);
    }

    // Expose selectModel function globally
    window.selectModel = function (modelId) {
        if (modelSelect) {
            modelSelect.value = modelId;
            // Scroll to the select field smoothly
            modelSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    // Form submission
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = leadForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you! Our minimalist experts will connect with you smoothly.');
                leadForm.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }
});
