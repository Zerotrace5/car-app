// Car Data - Fixed duplicate IDs and cleaned up
const cars = [
    {
        id: 1,
        make: "Toyota",
        model: "Camry",
        year: 2022,
        price: 24999,
        mileage: "15,000",
        type: "sedan",
        condition: "used",
        category: "luxury",
        image: "https://i.pinimg.com/736x/92/22/96/922296a236c317d56210b4a22067a2c2.jpg",
        features: ["Leather Seats", "Sunroof", "Backup Camera", "Bluetooth"]
    },
    {
        id: 2,
        make: "Honda",
        model: "Civic",
        year: 2023,
        price: 22999,
        mileage: "5,000",
        type: "sedan",
        condition: "new",
        category: "standard",
        image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1636&q=80",
        features: ["Apple CarPlay", "Lane Assist", "Keyless Entry", "Bluetooth"]
    },
    {
        id: 3,
        make: "Toyota",
        model: "2005 Toyota Camry",
        year: 2005,
        price: 15999,
        mileage: "120,000",
        type: "sedan",
        condition: "used",
        category: "standard",
        image: "https://i.pinimg.com/736x/a3/48/c8/a348c8b15dbbe5148272db2f8604cffb.jpg",
        features: ["Leather Seat", "Lane Assist", "Keyless Entry", "Bluetooth"]
    },
    {
        id: 4,
        make: "Ford",
        model: "F-150",
        year: 2021,
        price: 34999,
        mileage: "25,000",
        type: "truck",
        condition: "used",
        category: "standard",
        image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        features: ["4WD", "Towing Package", "Backup Camera", "Bluetooth"]
    },
    {
        id: 5,
        make: "BMW",
        model: "X5",
        year: 2023,
        price: 65000,
        mileage: "2,000",
        type: "suv",
        condition: "new",
        category: "luxury",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        features: ["Leather Seats", "Panoramic Sunroof", "Heated Seats", "Navigation"]
    },
    {
        id: 6,
        make: "BMW",
        model: "X3",
        year: 2023,
        price: 55000,
        mileage: "2,000",
        type: "suv",
        condition: "new",
        category: "luxury",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        features: ["Leather Seats", "Panoramic Sunroof", "Heated Seats", "Navigation", "Tinted Screen"]
    },
    {
        id: 7,
        make: "Mercedes",
        model: "C-Class",
        year: 2020,
        price: 38999,
        mileage: "18,000",
        type: "sedan",
        condition: "used",
        category: "luxury",
        image: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80",
        features: ["Leather Seats", "Sunroof", "Backup Camera", "Premium Sound"]
    },
    {
        id: 8,
        make: "Mercedes",
        model: "AMG",
        year: 2020,
        price: 75000,
        mileage: "18,000",
        type: "sedan",
        condition: "used",
        category: "luxury",
        image: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80",
        features: ["Leather Seats", "Sunroof", "Backup Camera", "Premium Sound", "White Screen"]
    },
    {
        id: 9,
        make: "Toyota",
        model: "RAV4",
        year: 2022,
        price: 28000,
        mileage: "12,000",
        type: "suv",
        condition: "used",
        category: "standard",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        features: ["AWD", "Apple CarPlay", "Backup Camera", "Bluetooth"]
    }
];

// DOM Elements
let carGrid, filterBtns, searchForm, makeSelect, modelSelect, priceSelect;
let purchaseModal, closeModal, purchaseForm, installBtn, installPrompt;
let installConfirm, installCancel, mobileMenuBtn, navMenu;

// Model data for each make
const modelsByMake = {
    "Toyota": ["Camry", "Corolla", "RAV4", "Highlander", "Tacoma", "2005 Toyota Camry"],
    "Honda": ["Civic", "Accord", "CR-V", "Pilot", "Odyssey"],
    "Ford": ["F-150", "Explorer", "Mustang", "Escape", "Ranger"],
    "BMW": ["X5", "X3", "3 Series", "5 Series", "7 Series"],
    "Mercedes": ["C-Class", "E-Class", "S-Class", "GLC", "GLE", "AMG"]
};

// Exchange rate
const EXCHANGE_RATE = 1500;

// Initialize DOM elements
function initializeDOMElements() {
    carGrid = document.getElementById('car-grid');
    filterBtns = document.querySelectorAll('.filter-btn');
    searchForm = document.getElementById('search-form');
    makeSelect = document.getElementById('make');
    modelSelect = document.getElementById('model');
    priceSelect = document.getElementById('price');
    purchaseModal = document.getElementById('purchase-modal');
    closeModal = document.querySelector('.close-modal');
    purchaseForm = document.getElementById('purchase-form');
    installBtn = document.getElementById('install-btn');
    installPrompt = document.getElementById('install-prompt');
    installConfirm = document.getElementById('install-confirm');
    installCancel = document.getElementById('install-cancel');
    mobileMenuBtn = document.querySelector('.mobile-menu');
    navMenu = document.querySelector('nav ul');
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements first
    initializeDOMElements();
    
    // Check if required elements exist
    if (!carGrid) {
        console.error('Required DOM elements not found');
        return;
    }
    
    // Setup database
    setupDatabase();
    
    // Load cars from database or use default
    const dbCars = getCarsFromDB();
    displayCars(dbCars.length > 0 ? dbCars : cars);
    
    // Setup event listeners
    setupEventListeners();
    
    // Populate make dropdown
    populateMakeDropdown();
    
    // Setup testimonial pagination if element exists
    if (document.querySelector('.testimonial-grid')) {
        setupTestimonialPagination();
    }
    
    // Setup contact form if it exists
    setupContactForm();
    
    // Setup newsletter form if it exists
    setupNewsletterForm();
});

// Display cars in the grid
function displayCars(carsToDisplay) {
    if (!carGrid) return;
    
    carGrid.innerHTML = '';
    
    if (carsToDisplay.length === 0) {
        carGrid.innerHTML = '<p class="no-results">No cars match your search criteria. Please try different filters.</p>';
        return;
    }
    
    carsToDisplay.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.dataset.id = car.id;
        carCard.dataset.category = car.category;
        carCard.dataset.condition = car.condition;
        
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.make} ${car.model}" loading="lazy">
            </div>
            <div class="car-details">
                <h3>${car.year} ${car.make} ${car.model}</h3>
                <div class="car-meta">
                    <span>${car.mileage} miles</span>
                    <span>${car.type}</span>
                </div>
                <div class="car-price">$${car.price.toLocaleString()}</div>
                <div class="car-features">
                    ${car.features.map(feature => `<span>${feature}</span>`).join('')}
                </div>
                <button class="btn purchase-btn" data-id="${car.id}">Purchase Now</button>
            </div>
        `;
        
        carGrid.appendChild(carCard);
    });
    
    // Add event listeners to purchase buttons
    attachPurchaseButtonListeners();
}

// Attach purchase button listeners
function attachPurchaseButtonListeners() {
    const purchaseButtons = document.querySelectorAll('.purchase-btn');
    purchaseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const carId = parseInt(this.dataset.id);
            openPurchaseModal(carId);
        });
    });
}

// Setup all event listeners
function setupEventListeners() {
    try {
        // Filter buttons
        if (filterBtns) {
            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    const filter = this.dataset.filter;
                    filterCars(filter);
                });
            });
        }
        
        // Search form
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                searchCars();
            });
        }
        
        // Make dropdown change
        if (makeSelect) {
            makeSelect.addEventListener('change', function() {
                populateModelDropdown(this.value);
            });
        }
        
        // Modal close button
        if (closeModal) {
            closeModal.addEventListener('click', closePurchaseModal);
        }
        
        // Click outside modal to close
        window.addEventListener('click', function(e) {
            if (e.target === purchaseModal) {
                closePurchaseModal();
            }
        });
        
        // Purchase form submission
        if (purchaseForm) {
            purchaseForm.addEventListener('submit', function(e) {
                e.preventDefault();
                processPurchase();
            });
            
            // Receipt upload preview
            const receiptInput = document.getElementById('receipt');
            if (receiptInput) {
                receiptInput.addEventListener('change', handleReceiptUpload);
            }
        }
        
        // Install app button
        if (installBtn) {
            installBtn.addEventListener('click', showInstallPrompt);
        }
        
        // Install confirm/cancel buttons
        if (installConfirm) {
            installConfirm.addEventListener('click', installApp);
        }
        if (installCancel) {
            installCancel.addEventListener('click', hideInstallPrompt);
        }
        
        // Mobile menu toggle
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        }
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 70,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        if (navMenu) {
                            navMenu.classList.remove('show');
                        }
                    }
                }
            });
        });
        
    } catch (error) {
        console.error('Error setting up event listeners:', error);
    }
}

// Filter cars by category
function filterCars(filter) {
    let filteredCars = getCarsFromDB().length > 0 ? getCarsFromDB() : cars;
    
    if (filter !== 'all') {
        filteredCars = filteredCars.filter(car => {
            return car.category === filter || car.condition === filter;
        });
    }
    
    displayCars(filteredCars);
}

// Search cars based on form criteria
function searchCars() {
    if (!makeSelect || !modelSelect || !priceSelect) return;
    
    const make = makeSelect.value;
    const model = modelSelect.value;
    const maxPrice = priceSelect.value ? parseInt(priceSelect.value) : null;
    
    let results = getCarsFromDB().length > 0 ? getCarsFromDB() : cars;
    
    if (make) {
        results = results.filter(car => car.make === make);
    }
    
    if (model) {
        results = results.filter(car => car.model === model);
    }
    
    if (maxPrice) {
        results = results.filter(car => car.price <= maxPrice);
    }
    
    displayCars(results);
    
    // Scroll to results
    const inventorySection = document.getElementById('inventory');
    if (inventorySection) {
        window.scrollTo({
            top: inventorySection.offsetTop - 70,
            behavior: 'smooth'
        });
    }
}

// Populate make dropdown
function populateMakeDropdown() {
    if (!makeSelect) return;
    
    const allCars = getCarsFromDB().length > 0 ? getCarsFromDB() : cars;
    const makes = [...new Set(allCars.map(car => car.make))];
    
    makes.forEach(make => {
        const option = document.createElement('option');
        option.value = make;
        option.textContent = make;
        makeSelect.appendChild(option);
    });
}

// Populate model dropdown based on make
function populateModelDropdown(make) {
    if (!modelSelect) return;
    
    modelSelect.innerHTML = '<option value="">Any Model</option>';
    
    if (make && modelsByMake[make]) {
        modelsByMake[make].forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
    }
}

// Helper function to get car by ID
function getCarById(id) {
    const dbCars = getCarsFromDB();
    const allCars = dbCars.length > 0 ? dbCars : cars;
    return allCars.find(c => c.id === id);
}

// Open purchase modal with car details
function openPurchaseModal(carId) {
    const car = getCarById(carId);
    
    if (car && purchaseModal) {
        const carModelInput = document.getElementById('car-model');
        const carPriceInput = document.getElementById('car-price');
        const carPriceNairaInput = document.getElementById('car-price-naira');
        
        if (carModelInput) {
            carModelInput.value = `${car.year} ${car.make} ${car.model}`;
        }
        
        if (carPriceInput) {
            carPriceInput.value = `$${car.price.toLocaleString()}`;
        }
        
        // Calculate and display Naira price
        if (carPriceNairaInput) {
            const nairaPrice = car.price * EXCHANGE_RATE;
            carPriceNairaInput.value = `₦${nairaPrice.toLocaleString()}`;
        }
        
        // Reset form and show modal
        if (purchaseForm) {
            purchaseForm.reset();
            // Re-populate the readonly fields
            if (carModelInput) carModelInput.value = `${car.year} ${car.make} ${car.model}`;
            if (carPriceInput) carPriceInput.value = `$${car.price.toLocaleString()}`;
            if (carPriceNairaInput) {
                const nairaPrice = car.price * EXCHANGE_RATE;
                carPriceNairaInput.value = `₦${nairaPrice.toLocaleString()}`;
            }
        }
        
        const receiptPreview = document.getElementById('receipt-preview');
        if (receiptPreview) {
            receiptPreview.style.display = 'none';
        }
        
        purchaseModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close purchase modal
function closePurchaseModal() {
    if (purchaseModal) {
        purchaseModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Handle receipt upload and preview
function handleReceiptUpload(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('receipt-preview');
    
    if (file && preview) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Receipt Preview" style="max-width: 100%; max-height: 200px;">`;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// Process purchase form
function processPurchase() {
    if (!purchaseForm) return;
    
    const formData = new FormData(purchaseForm);
    const purchaseData = {
        car: document.getElementById('car-model')?.value || '',
        price: document.getElementById('car-price')?.value || '',
        priceNaira: document.getElementById('car-price-naira')?.value || '',
        name: formData.get('full-name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        payment: formData.get('payment'),
        timestamp: new Date().toISOString()
    };
    
    // Validate required fields
    if (!purchaseData.name || !purchaseData.email || !purchaseData.phone || !purchaseData.address || !purchaseData.payment) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Save order to database
    addOrderToDB(purchaseData);
    
    // Show success message
    alert(`Thank you for your purchase, ${purchaseData.name}! We will contact you shortly to confirm your order. Thanks for using AutoElite!`);
    
    // Reset form and close modal
    purchaseForm.reset();
    closePurchaseModal();
}

// PWA Installation functionality
let deferredPrompt;

// Show install prompt
function showInstallPrompt() {
    if (installPrompt) {
        installPrompt.style.display = 'block';
    }
}

// Hide install prompt
function hideInstallPrompt() {
    if (installPrompt) {
        installPrompt.style.display = 'none';
    }
}

// Install app
function installApp() {
    hideInstallPrompt();
    
    if (deferredPrompt) {
        deferredPrompt.prompt();
        
        deferredPrompt.userChoice.then(choiceResult => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            } else {
                console.log('User dismissed the install prompt');
            }
            deferredPrompt = null;
        });
    } else {
        alert('To install the app, look for the "Add to Home Screen" option in your browser\'s menu.');
    }
}

// Listen for beforeinstallprompt event
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) {
        installBtn.style.display = 'inline-block';
    }
});

// Toggle mobile menu
function toggleMobileMenu() {
    if (navMenu) {
        navMenu.classList.toggle('show');
    }
}

// Database Functions
function setupDatabase() {
    if (!localStorage.getItem('autoEliteCars')) {
        localStorage.setItem('autoEliteCars', JSON.stringify(cars));
    }
    if (!localStorage.getItem('autoEliteOrders')) {
        localStorage.setItem('autoEliteOrders', JSON.stringify([]));
    }
}

function getCarsFromDB() {
    try {
        return JSON.parse(localStorage.getItem('autoEliteCars')) || [];
    } catch (error) {
        console.error('Error getting cars from database:', error);
        return [];
    }
}

function addCarToDB(car) {
    try {
        const cars = getCarsFromDB();
        car.id = cars.length > 0 ? Math.max(...cars.map(c => c.id)) + 1 : 1;
        cars.push(car);
        localStorage.setItem('autoEliteCars', JSON.stringify(cars));
        return car;
    } catch (error) {
        console.error('Error adding car to database:', error);
        return null;
    }
}

function getOrdersFromDB() {
    try {
        return JSON.parse(localStorage.getItem('autoEliteOrders')) || [];
    } catch (error) {
        console.error('Error getting orders from database:', error);
        return [];
    }
}

function addOrderToDB(order) {
    try {
        const orders = getOrdersFromDB();
        order.id = orders.length + 1;
        orders.push(order);
        localStorage.setItem('autoEliteOrders', JSON.stringify(orders));
        return order;
    } catch (error) {
        console.error('Error adding order to database:', error);
        return null;
    }
}

// Testimonial Pagination
function setupTestimonialPagination() {
    const testimonialContainer = document.querySelector('.testimonial-grid');
    if (!testimonialContainer) return;

    const testimonials = Array.from(document.querySelectorAll('.testimonial-card'));
    if (testimonials.length <= 3) return;

    const itemsPerPage = 3;
    let currentPage = 1;
    
    function showPage(page) {
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        
        testimonials.forEach((testimonial, index) => {
            testimonial.style.display = (index >= startIndex && index < endIndex) ? 'block' : 'none';
        });
    }

    const pageCount = Math.ceil(testimonials.length / itemsPerPage);
    const paginationDiv = document.createElement('div');
    paginationDiv.className = 'testimonial-pagination';
    
    for (let i = 1; i <= pageCount; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'page-btn';
        if (i === 1) pageBtn.classList.add('active');
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => {
            currentPage = i;
            showPage(currentPage);
            document.querySelectorAll('.page-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            pageBtn.classList.add('active');
        });
        paginationDiv.appendChild(pageBtn);
    }

    testimonialContainer.parentNode.insertBefore(paginationDiv, testimonialContainer.nextSibling);
    showPage(1);
}

// Setup contact form
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const contactData = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message'),
                timestamp: new Date().toISOString()
            };
            
            console.log('Contact form submitted:', contactData);
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
}

// Setup newsletter form
function setupNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            console.log('Newsletter subscription:', email);
            alert('Thank you for subscribing to our newsletter!');
            this.reset();
        });
    }
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful with scope: ', registration.scope);
        }).catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}