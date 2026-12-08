// Menu data is kept in one array so items are easy to add or edit.
// Prices and availability must be confirmed with the shop.
const menuItems = [
    { name: 'Pista Khoya Barfi', category: 'sweets', image: 'uploads/Pista_Khoya_Barfi.png', price: 680, unit: 'kg', description: 'A classic barfi with a finishing touch of pistachios.' },
    { name: 'Boondi Laddu', category: 'sweets', image: 'uploads/Boondi_Laddu.png', price: 400, unit: 'kg', description: 'A familiar favourite for celebrations and sharing.' },
    { name: 'Rasgulla', category: 'sweets', image: 'uploads/Rasgulla.png', price: 360, unit: 'kg', description: 'Soft, syrup-soaked sweets for a little after-meal treat.' },
    { name: 'Peda', category: 'sweets', image: 'uploads/Peda.png', price: 540, unit: 'kg', description: 'Traditional milk sweets, perfect for a small box of happiness.' },
    { name: 'Nariyal Barfi', category: 'sweets', image: 'uploads/Nariyal_Barfi.png', price: 480, unit: 'kg', description: 'A coconut favourite to enjoy with family and friends.' },
    { name: 'Dodha Barfi', category: 'sweets', image: 'uploads/Dodha_Barfi.png', price: 620, unit: 'kg', description: 'A rich traditional sweet for your festive spread.' },
    { name: 'Chandrakala', category: 'sweets', image: 'uploads/Chandrakala.png', price: 580, unit: 'kg', description: 'A traditional festive treat for special occasions.' },
    { name: 'Dal Sev Namkeen', category: 'namkeen', image: 'uploads/Dal_Sev_Namkeen.png', price: 280, unit: 'kg', description: 'A savoury dal and sev mixture to go with your evening chai.' },
    { name: 'Namak Paare', category: 'namkeen', image: 'uploads/namkeen namak paare.jpg', price: 240, unit: 'kg', description: 'Crisp savoury bites for a tea-time snack.' },
    { name: 'Mini Samosa', category: 'namkeen', image: 'uploads/namkeen mini samosa.jpg', compactPoster: true, price: 160, unit: '400 g box', description: 'Little savoury samosas for sharing over a cup of tea.' },
    { name: 'Holi Special Hamper', category: 'hampers', image: 'uploads/Holi special hamper.jpg', poster: true, price: 850, unit: 'hamper', description: 'Celebrate with a festive selection inspired by gujiya and savoury favourites. Contents to be confirmed.' },
    { name: 'Rakshabandhan Special', category: 'hampers', image: 'uploads/Rakshabandhan special image.jpg', poster: true, price: 950, unit: 'hamper', description: 'A festive sweet gift for celebrating the bond between siblings. Contents to be confirmed.' },
    { name: 'Christmas Special', category: 'hampers', image: 'uploads/christmas image.jpg', poster: true, price: 350, unit: 'gift pack', description: 'A festive dal sev namkeen gift pack for sharing. Pack weight to be confirmed.' }
];

const categoryNames = { sweets: 'Sweets', namkeen: 'Namkeen', hampers: 'Hampers' };
const menuContainer = document.getElementById('menu-items');
const filterButtons = document.querySelectorAll('.filter-button');

function displayMenu(category) {
    const visibleItems = menuItems.filter(function (item) {
        return category === 'all' || item.category === category;
    });

    // Only our own fixed menu data is inserted into the page here.
    menuContainer.innerHTML = visibleItems.map(function (item) {
        const picture = item.image
            ? `<img class="${item.poster ? 'menu-poster' : item.compactPoster ? 'menu-compact-poster' : ''}" src="${item.image}" alt="${item.name}${item.poster || item.compactPoster ? ' promotional image' : ''}" loading="lazy" width="400" height="220">`
            : `<div class="menu-placeholder"><strong>${categoryNames[item.category]}</strong><span>Photo to be added</span></div>`;

        return `<div class="col-sm-6 col-lg-4">
            <article class="menu-card">
                ${picture}
                <div class="menu-card-body">
                    <p class="menu-category">${categoryNames[item.category]}</p>
                    <h3>${item.name}</h3>
                    <p class="menu-price">₹${item.price.toLocaleString('en-IN')} <span>/ ${item.unit}</span></p>
                    <p class="menu-card-description">${item.description}</p>
                </div>
            </article>
        </div>`;
    }).join('');

    const label = category === 'all' ? 'all categories' : categoryNames[category].toLowerCase();
    document.getElementById('menu-count').textContent = `Showing ${visibleItems.length} items in ${label}`;
}

filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        filterButtons.forEach(function (filter) {
            const isSelected = filter === button;
            filter.classList.toggle('selected', isSelected);
            filter.setAttribute('aria-pressed', String(isSelected));
        });
        displayMenu(button.dataset.category);
    });
});

displayMenu('all');

// Build the enquiry choices from the same menu data.
const orderForm = document.getElementById('order-form');
const orderItem = document.getElementById('order-item');
const quantityInput = document.getElementById('order-quantity');
const deliveryDate = document.getElementById('delivery-date');
const confirmation = document.getElementById('order-confirmation');

menuItems.forEach(function (item, index) {
    orderItem.add(new Option(item.name + ' (' + item.unit + ')', String(index)));
});

function updateQuantityUnit() {
    const item = orderItem.value === '' ? null : menuItems[Number(orderItem.value)];
    const byWeight = item && item.unit === 'kg';
    quantityInput.min = byWeight ? '0.25' : '1';
    quantityInput.step = byWeight ? '0.25' : '1';
    document.getElementById('quantity-unit').textContent = item ? '(' + item.unit + ')' : '(select an item for unit)';
    document.getElementById('quantity-help').textContent = !item
        ? 'Choose an item to see the required quantity unit.'
        : byWeight ? 'Enter weight in kg, in steps of 0.25 (for example, 2.5).' : 'Enter a whole number of packs, boxes or hampers.';
}

// Compare date-only values using the shop's timezone, including after midnight.
function updateDeliveryMinimum() {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const part = function (type) { return parts.find(function (entry) { return entry.type === type; }).value; };
    deliveryDate.min = part('year') + '-' + part('month') + '-' + part('day');
    deliveryDate.setCustomValidity(deliveryDate.value && deliveryDate.value < deliveryDate.min
        ? 'Please choose today or a future delivery date.' : '');
}

orderItem.addEventListener('change', updateQuantityUnit);
deliveryDate.addEventListener('focus', updateDeliveryMinimum);
deliveryDate.addEventListener('input', updateDeliveryMinimum);
['customer-name', 'customer-address'].forEach(function (id) {
    const field = document.getElementById(id);
    field.addEventListener('input', function () {
        field.setCustomValidity(field.value.trim() ? '' : 'Please enter this detail.');
    });
});
orderForm.addEventListener('input', function () { confirmation.hidden = true; });
orderForm.addEventListener('change', function () { confirmation.hidden = true; });
orderForm.addEventListener('submit', function (event) {
    event.preventDefault();
    updateDeliveryMinimum();
    if (!orderForm.reportValidity()) return;
    const item = menuItems[Number(orderItem.value)];
    const customer = document.getElementById('customer-name').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    if (!customer || !address) return;
    const dateLabel = deliveryDate.value.split('-').reverse().join('/');
    confirmation.textContent = 'Enquiry summary for ' + customer + ': ' + quantityInput.value + ' ' + item.unit + ' of ' + item.name + ', requested for ' + dateLabel + ', at ' + address + '. Delivery requires shop confirmation.';
    confirmation.hidden = false;
});
orderForm.addEventListener('reset', function () {
    confirmation.hidden = true;
    orderForm.querySelectorAll('input, textarea').forEach(function (field) { field.setCustomValidity(''); });
    setTimeout(updateQuantityUnit, 0);
});
updateQuantityUnit();
updateDeliveryMinimum();

// Save the latest feedback response in this browser's local storage.
const feedbackForm = document.getElementById('feedback-form');
const feedbackConfirmation = document.getElementById('feedback-confirmation');
const feedbackTextFields = ['feedback-name', 'feedback-items', 'feedback-service'].map(function (id) {
    return document.getElementById(id);
});

function validateFeedbackText() {
    feedbackTextFields.forEach(function (field) {
        field.setCustomValidity(field.value.trim() ? '' : 'Please enter this detail.');
    });
}

feedbackForm.addEventListener('input', function () {
    validateFeedbackText();
    feedbackConfirmation.hidden = true;
});
feedbackForm.addEventListener('change', function () { feedbackConfirmation.hidden = true; });
feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();
    validateFeedbackText();
    if (!feedbackForm.reportValidity()) return;

    const rating = document.getElementById('feedback-rating').value;
    const response = {
        name: feedbackTextFields[0].value.trim(),
        contactNumber: document.getElementById('feedback-phone').value,
        rating: Number(rating),
        itemsFeedback: feedbackTextFields[1].value.trim(),
        serviceFeedback: feedbackTextFields[2].value.trim(),
        savedAt: new Date().toISOString()
    };
    try {
        localStorage.setItem('radheySweetsFeedback', JSON.stringify(response));
    } catch (error) {
        feedbackConfirmation.textContent = 'Unable to save your response in this browser. Please allow browser storage and try again.';
        feedbackConfirmation.hidden = false;
        return;
    }
    // textContent safely displays customer text without interpreting HTML.
    feedbackConfirmation.textContent = 'Thank you, ' + feedbackTextFields[0].value.trim() + '! Your response is saved in this browser.\n'
        + 'Overall rating: ' + rating + ' / 5\n'
        + 'Items: ' + feedbackTextFields[1].value.trim() + '\n'
        + 'Service: ' + feedbackTextFields[2].value.trim();
    feedbackConfirmation.hidden = false;
});
feedbackForm.addEventListener('reset', function () {
    feedbackTextFields.forEach(function (field) { field.setCustomValidity(''); });
    feedbackConfirmation.textContent = '';
    feedbackConfirmation.hidden = true;
});
