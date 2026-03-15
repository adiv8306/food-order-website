const menuItems = [
    {
        id: 1,
        title: "Bruschetta",
        price: 8.99,
        description: "Toasted bread topped with tomatoes, garlic, and fresh basil.",
        category: "appetizer",
        image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        title: "Caesar Salad",
        price: 10.99,
        description: "Romaine lettuce, croutons, parmesan cheese with Caesar dressing.",
        category: "appetizer",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        title: "Margherita Pizza",
        price: 14.99,
        description: "Classic pizza with tomato sauce, mozzarella, and basil.",
        category: "main",
        image: "https://images.unsplash.com/photo-1571066811602-716837d681de?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        title: "Spaghetti Carbonara",
        price: 16.99,
        description: "Pasta with creamy sauce, pancetta, and parmesan cheese.",
        category: "main",
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        title: "Grilled Salmon",
        price: 22.99,
        description: "Fresh salmon fillet with lemon butter sauce and vegetables.",
        category: "main",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        title: "Beef Burger",
        price: 12.99,
        description: "Juicy beef patty with cheese, lettuce, and special sauce.",
        category: "main",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 7,
        title: "Tiramisu",
        price: 7.99,
        description: "Classic Italian dessert with coffee-soaked ladyfingers.",
        category: "dessert",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 8,
        title: "Chocolate Lava Cake",
        price: 8.99,
        description: "Warm chocolate cake with a molten center, served with ice cream.",
        category: "dessert",
        image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 9,
        title: "Red Wine",
        price: 9.99,
        description: "Glass of premium house red wine.",
        category: "drink",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 10,
        title: "Iced Tea",
        price: 3.99,
        description: "Refreshing homemade iced tea with lemon.",
        category: "drink",
        image: "https://images.unsplash.com/photo-1551029506-0807df4e2031?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
];

// Time slots for reservation
const timeSlots = [
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", 
    "1:00 PM", "1:30 PM", "2:00 PM", "5:00 PM", 
    "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", 
    "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
];

// Cart data
let cart = [];
let reservationData = null;

// DOM Elements
const menuItemsContainer = document.getElementById('menuItems');
const timeSlotsContainer = document.getElementById('timeSlots');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const overlay = document.getElementById('overlay');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const paymentPage = document.getElementById('paymentPage');
const backToHome = document.getElementById('backToHome');
const reservationForm = document.getElementById('reservationForm');
const filterButtons = document.querySelectorAll('.filter-btn');
const selectedTimeInput = document.getElementById('selectedTime');

// Initialize the app
function init() {
    renderMenuItems();
    renderTimeSlots();
    setupEventListeners();
    loadCartFromLocalStorage();
    updateCartUI();
}

// Render menu items
function renderMenuItems() {
    menuItemsContainer.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.className = `menu-item ${item.category}`;
        menuItemElement.dataset.category = item.category;
        menuItemElement.innerHTML = `
            <div class="menu-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="menu-item-content">
                <div class="menu-item-title">
                    <h3>${item.title}</h3>
                    <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                </div>
                <p class="menu-item-desc">${item.description}</p>
                <div class="add-to-cart">
                    <div class="quantity-control">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <input type="text" class="quantity" value="1" data-id="${item.id}" readonly>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="add-btn" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        menuItemsContainer.appendChild(menuItemElement);
    });
}

// Render time slots
function renderTimeSlots() {
    timeSlotsContainer.innerHTML = '';
    
    timeSlots.forEach(time => {
        const timeSlotElement = document.createElement('div');
        timeSlotElement.className = 'time-slot';
        timeSlotElement.textContent = time;
        timeSlotElement.dataset.time = time;
        timeSlotElement.addEventListener('click', () => selectTimeSlot(timeSlotElement, time));
        timeSlotsContainer.appendChild(timeSlotElement);
    });
}

// Select time slot
function selectTimeSlot(element, time) {
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    element.classList.add('selected');
    selectedTimeInput.value = time;
}

// Setup event listeners
function setupEventListeners() {
    // Cart toggle
    cartIcon.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    overlay.addEventListener('click', toggleCart);
    
    // Checkout button
    checkoutBtn.addEventListener('click', proceedToCheckout);
    
    // Back to home from payment page
    backToHome.addEventListener('click', () => {
        paymentPage.style.display = 'none';
        document.querySelector('header').style.display = 'block';
        document.querySelector('footer').style.display = 'block';
    });
    
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            filterMenuItems(filter);
        });
    });
    
    // Reservation form submission
    reservationForm.addEventListener('submit', handleReservationSubmit);
    
    // Add to cart buttons (delegated)
    menuItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-btn')) {
            const itemId = parseInt(e.target.dataset.id);
            const quantityInput = document.querySelector(`.quantity[data-id="${itemId}"]`);
            const quantity = parseInt(quantityInput.value);
            addToCart(itemId, quantity);
        }
        
        // Quantity controls
        if (e.target.classList.contains('plus')) {
            const itemId = parseInt(e.target.dataset.id);
            const quantityInput = document.querySelector(`.quantity[data-id="${itemId}"]`);
            quantityInput.value = parseInt(quantityInput.value) + 1;
        }
        
        if (e.target.classList.contains('minus')) {
            const itemId = parseInt(e.target.dataset.id);
            const quantityInput = document.querySelector(`.quantity[data-id="${itemId}"]`);
            if (parseInt(quantityInput.value) > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
            }
        }
    });
    
    // Cart item controls (delegated)
    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-item')) {
            const itemId = parseInt(e.target.dataset.id);
            removeFromCart(itemId);
        }
        
        if (e.target.classList.contains('increase-quantity')) {
            const itemId = parseInt(e.target.dataset.id);
            updateCartItemQuantity(itemId, 1);
        }
        
        if (e.target.classList.contains('decrease-quantity')) {
            const itemId = parseInt(e.target.dataset.id);
            updateCartItemQuantity(itemId, -1);
        }
    });
}

// Toggle cart visibility
function toggleCart() {
    cartModal.classList.toggle('open');
    overlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
}

// Filter menu items
function filterMenuItems(filter) {
    const items = document.querySelectorAll('.menu-item');
    
    items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Add item to cart
function addToCart(itemId, quantity) {
    const item = menuItems.find(i => i.id === itemId);
    
    if (!item) return;
    
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: quantity,
            image: item.image
        });
    }
    
    saveCartToLocalStorage();
    updateCartUI();
    showAddedToCartMessage(item.title);
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCartToLocalStorage();
    updateCartUI();
}

// Update cart item quantity
function updateCartItemQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCartToLocalStorage();
            updateCartUI();
        }
    }
}

// Update cart UI
function updateCartUI() {
    // Update cart items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty</div>';
    } else {
        cartItemsContainer.innerHTML = '';
        
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.title}" width="50">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="decrease-quantity" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity" data-id="${item.id}">+</button>
                </div>
                <div class="remove-item" data-id="${item.id}">×</div>
            `;
            cartItemsContainer.appendChild(cartItemElement);
        });
    }
    
    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Show "added to cart" message
function showAddedToCartMessage(itemName) {
    const message = document.createElement('div');
    message.className = 'added-to-cart-message';
    message.textContent = `${itemName} added to cart!`;
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        message.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 2000);
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items to proceed.');
        return;
    }
    
    // Hide header and footer
    document.querySelector('header').style.display = 'none';
    document.querySelector('footer').style.display = 'none';
    
    // Show payment page
    paymentPage.style.display = 'block';
    
    // Close cart
    toggleCart();
    
    // Save order data (simulating export to Excel)
    saveOrderData();
}

// Handle reservation form submission
function handleReservationSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(reservationForm);
    const reservation = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        guests: formData.get('guests'),
        time: formData.get('selectedTime'),
        specialRequests: formData.get('special-requests'),
        createdAt: new Date().toISOString()
    };
    
    reservationData = reservation;
    
    // Save reservation data (simulating export to Excel)
    saveReservationData();
    
    // Show success message
    alert(`Table booked successfully for ${reservation.guests} people on ${reservation.date} at ${reservation.time}. A confirmation has been sent to ${reservation.email}.`);
    
    // Reset form
    reservationForm.reset();
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    selectedTimeInput.value = '';
}

// Save cart to local storage
function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from local storage
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save order data to Google Sheets
function saveOrderData() {
    const order = {
        sheet: 'Orders',
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString()
    };
    
    // Replace with your web app URL
    const webAppUrl = 'https://script.google.com/macros/s/AKfycbz1UpaDTfyzK7IFHKay8tNwEQHDBGQtB3yEzxNUpmiI4C00Pp3FLiLwisB0BiIoL4MVFg/exec';
    
    fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(order) // Use the order object we created
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log('Order saved to Google Sheets:', data);
        // Clear cart after successful submission
        cart = [];
        saveCartToLocalStorage();
        updateCartUI();
    })
    .catch(error => {
        console.error('Error saving order:', error);
        alert('Failed to save order. Please try again.');
    });
}

// Save reservation data to Google Sheets
function saveReservationData() {
    const reservation = {
        sheet: 'Reservations',
        name: reservationData.name,
        email: reservationData.email,
        phone: reservationData.phone,
        date: reservationData.date,
        time: reservationData.time,
        guests: reservationData.guests,
        specialRequests: reservationData.specialRequests || '',
        createdAt: new Date().toISOString()
    };
    
    // Replace with your web app URL
    const webAppUrl = 'https://script.google.com/macros/s/AKfycbz1UpaDTfyzK7IFHKay8tNwEQHDBGQtB3yEzxNUpmiI4C00Pp3FLiLwisB0BiIoL4MVFg/exec';
    
    fetch(webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reservation) // Use the reservation object we created
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log('Reservation saved to Google Sheets:', data);
    })
    .catch(error => {
        console.error('Error saving reservation:', error);
        alert('Failed to save reservation. Please try again.');
    });
}

// Initialize the app
document.addEventListener('DOMContentLoaded', init);