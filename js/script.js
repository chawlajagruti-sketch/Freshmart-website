/* ==========================================
   FreshMart Interactive Website JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. PRELOADER
       ========================================== */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        });
        
        // Fallback: hide preloader after 3 seconds in case load event takes too long
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 3000);
    }


    /* ==========================================
       2. STICKY NAVBAR & ACTIVE SECTIONS
       ========================================== */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky class toggle
        if (window.scrollY > 50) {
            navbar.classList.add('scroll-active');
        } else {
            navbar.classList.remove('scroll-active');
        }

        // Active link on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // adjust offset for sticky navbar height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once initially on page load


    /* ==========================================
       3. MOBILE NAVIGATION (HAMBURGER MENU)
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    /* ==========================================
       4. OFFERS IMAGE SLIDER / CAROUSEL
       ========================================== */
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlideIndex = 0;
    let slideTimer;

    const showSlide = (index) => {
        // Reset indexes boundary
        if (index >= slides.length) currentSlideIndex = 0;
        else if (index < 0) currentSlideIndex = slides.length - 1;
        else currentSlideIndex = index;

        // Slide transform slide wrapper width (100% per slide)
        const slidesWrapper = document.getElementById('slides-wrapper');
        if (slidesWrapper) {
            slidesWrapper.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        }

        // Toggle Active Classes for slides and dots
        slides.forEach((slide, idx) => {
            if (idx === currentSlideIndex) slide.classList.add('active');
            else slide.classList.remove('active');
        });

        dots.forEach((dot, idx) => {
            if (idx === currentSlideIndex) dot.classList.add('active');
            else dot.classList.remove('active');
        });
    };

    const nextSlide = () => showSlide(currentSlideIndex + 1);
    const prevSlide = () => showSlide(currentSlideIndex - 1);

    const startSlideShow = () => {
        slideTimer = setInterval(nextSlide, 8000); // Swap slides every 8 seconds
    };

    const resetSlideTimer = () => {
        clearInterval(slideTimer);
        startSlideShow();
    };

    // Event Listeners for Controls
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetSlideTimer();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetSlideTimer();
        });
    }

    // Dots indicators click event
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            showSlide(index);
            resetSlideTimer();
        });
    });

    // Start auto slide
    if (slides.length > 0) {
        startSlideShow();
    }


    /* ==========================================
       5. WEEKLY DEAL COUNTDOWN TIMERS
       ========================================== */
    const initCountdown = (elementId, endTimeStr) => {
        const timerContainer = document.getElementById(elementId);
        if (!timerContainer) return;

        const daysSpan = timerContainer.querySelector('.days');
        const hoursSpan = timerContainer.querySelector('.hours');
        const minutesSpan = timerContainer.querySelector('.minutes');
        const secondsSpan = timerContainer.querySelector('.seconds');

        const endTime = new Date(endTimeStr).getTime();

        const updateClock = () => {
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance < 0) {
                clearInterval(timeInterval);
                timerContainer.innerHTML = "<div class='timer-box' style='min-width: 150px; padding: 15px;'><span style='font-size: 16px;'>PROMOTION EXPIRED</span></div>";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysSpan.textContent = String(days).padStart(2, '0');
            hoursSpan.textContent = String(hours).padStart(2, '0');
            minutesSpan.textContent = String(minutes).padStart(2, '0');
            secondsSpan.textContent = String(seconds).padStart(2, '0');
        };

        updateClock(); // Initial run
        const timeInterval = setInterval(updateClock, 1000);
    };

    // Initialize Countdown Timers (Dates set dynamically into the future)
    // Dynamic generation of countdown date for College Demo (e.g., 7 and 10 days in future)
    const futureDate1 = new Date();
    futureDate1.setDate(futureDate1.getDate() + 7);
    const futureDate2 = new Date();
    futureDate2.setDate(futureDate2.getDate() + 10);

    initCountdown('timer-1', futureDate1.toISOString());
    initCountdown('timer-2', futureDate2.toISOString());


    /* ==========================================
       6. PRODUCTS FILTER & TABS SYSTEM
       ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productGrid = document.getElementById('product-grid');
    const productCards = document.querySelectorAll('.product-card');

    const filterProducts = (filterValue) => {
        // Highlight correct button
        filterBtns.forEach(btn => {
            if (btn.getAttribute('data-filter') === filterValue) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Add loading transition effect
        if (productGrid) {
            productGrid.style.opacity = '0.3';
        }

        setTimeout(() => {
            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow/animation
                    card.style.animation = 'none';
                    card.offsetHeight; // trigger reflow
                    card.style.animation = null;
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (productGrid) {
                productGrid.style.opacity = '1';
            }
        }, 250);
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filterValue = e.target.getAttribute('data-filter');
            filterProducts(filterValue);
        });
    });

    // Make category filtering accessible globally for links clicked in footer or categories
    window.filterCategory = (categoryName) => {
        filterProducts(categoryName);
        // Smooth scroll to products section
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };


    /* ==========================================
       7. PRODUCT SEARCH FILTER (UI ONLY)
       ========================================== */
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        
        if (query === '') {
            // If search is cleared, show all products
            filterProducts('all');
            return;
        }

        // Select 'All' filter tab UI
        filterBtns.forEach(btn => {
            if (btn.getAttribute('data-filter') === 'all') btn.classList.add('active');
            else btn.classList.remove('active');
        });

        // Filter products matching search keyword
        productCards.forEach(card => {
            const productName = card.getAttribute('data-name');
            if (productName && productName.includes(query)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        // Smooth scroll to products section so user sees results
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            } else if (searchInput.value === '') {
                filterProducts('all');
            }
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }


    /* ==========================================
       8. STATEFUL SHOPPING CART MANAGEMENT
       ========================================== */
    let cart = [];

    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');

    // Toggle Cart Drawer
    const openCart = () => {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
    };

    const closeCart = () => {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
    };

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeCart();
        });
    }

    // Load Cart from LocalStorage on page initialization
    const loadCart = () => {
        const storedCart = localStorage.getItem('freshmart_cart');
        if (storedCart) {
            cart = JSON.parse(storedCart);
        }
        updateCartUI();
    };

    // Save Cart State
    const saveCart = () => {
        localStorage.setItem('freshmart_cart', JSON.stringify(cart));
        updateCartUI();
    };

    // Update Cart numbers and items list
    const updateCartUI = () => {
        const cartCountBadge = document.getElementById('cart-count');
        const cartItemsContainer = document.getElementById('cart-items-container');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        const cartDrawerFooter = document.getElementById('cart-drawer-footer');
        const subtotalSpan = document.getElementById('cart-subtotal');
        const totalSpan = document.getElementById('cart-total');

        // Total items counter
        let totalItems = 0;
        let subtotalPrice = 0.0;

        // Render Cart items
        // Clear previous items but keep the empty cart message
        const cartItemElements = cartItemsContainer.querySelectorAll('.cart-item');
        cartItemElements.forEach(elem => elem.remove());

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'flex';
            cartDrawerFooter.style.display = 'none';
        } else {
            emptyCartMessage.style.display = 'none';
            cartDrawerFooter.style.display = 'block';

            cart.forEach(item => {
                totalItems += item.quantity;
                subtotalPrice += item.price * item.quantity;

                // Create Item DOM element
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="price">$${(item.price * item.quantity).toFixed(2)}</div>
                        <div class="cart-item-actions">
                            <div class="quantity-control">
                                <button class="qty-btn dec-qty" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                                <span class="qty-val">${item.quantity}</span>
                                <button class="qty-btn inc-qty" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                            </div>
                            <button class="item-delete-btn delete-item" data-id="${item.id}" title="Remove Item"><i class="fa-regular fa-trash-can"></i></button>
                        </div>
                    </div>
                `;
                
                // Append inside container, before the empty cart message node (which is hidden)
                cartItemsContainer.appendChild(cartItem);
            });
        }

        // Set navbar icon count and footer totals
        if (cartCountBadge) {
            cartCountBadge.textContent = totalItems;
            
            // Add pulse micro-animation to badge on count change
            cartCountBadge.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartCountBadge.style.transform = 'scale(1)';
            }, 200);
        }

        if (subtotalSpan) subtotalSpan.textContent = `$${subtotalPrice.toFixed(2)}`;
        if (totalSpan) totalSpan.textContent = `$${subtotalPrice.toFixed(2)}`;

        // Attach listeners dynamically to cart drawer buttons
        attachCartItemEventListeners();
    };

    // Quantity modifiers listeners inside Cart Sidebar
    const attachCartItemEventListeners = () => {
        const decBtns = document.querySelectorAll('.dec-qty');
        const incBtns = document.querySelectorAll('.inc-qty');
        const deleteBtns = document.querySelectorAll('.delete-item');

        decBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = btn.getAttribute('data-id');
                const targetItemIndex = cart.findIndex(item => item.id === itemId);
                if (targetItemIndex > -1) {
                    if (cart[targetItemIndex].quantity > 1) {
                        cart[targetItemIndex].quantity -= 1;
                    } else {
                        // Remove item completely if count goes below 1
                        cart.splice(targetItemIndex, 1);
                    }
                    saveCart();
                }
            });
        });

        incBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = btn.getAttribute('data-id');
                const targetItem = cart.find(item => item.id === itemId);
                if (targetItem) {
                    targetItem.quantity += 1;
                    saveCart();
                }
            });
        });

        deleteBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = btn.getAttribute('data-id');
                cart = cart.filter(item => item.id !== itemId);
                saveCart();
            });
        });
    };

    // Add To Cart logic from product card grids
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const img = btn.getAttribute('data-img');

            // Check if item exists already
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, img, quantity: 1 });
            }

            saveCart();
            openCart(); // Automatically show the shopping cart sidebar
        });
    });

    // Checkout UI notification
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('Thank you for your order! Checkout simulated successfully. (College Project UI Demo)');
            cart = [];
            saveCart();
            closeCart();
        });
    }

    // Load initial cart state
    loadCart();


    /* ==========================================
       9. CONTACT FORM VALIDATION & INTERACTION
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    const formSuccessAlert = document.getElementById('form-success-alert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            // Name validation
            if (nameInput.value.trim() === '') {
                nameInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('invalid');
            }

            // Email validation (Simple Regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                emailInput.parentElement.classList.remove('invalid');
            }

            // Message validation
            if (messageInput.value.trim() === '') {
                messageInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                messageInput.parentElement.classList.remove('invalid');
            }

            if (isValid) {
                // Show sliding overlay success card on successful mock submit
                formSuccessAlert.classList.add('show');
                contactForm.reset();
                
                // Hide alert after 5 seconds and restore standard view
                setTimeout(() => {
                    formSuccessAlert.classList.remove('show');
                }, 5000);
            }
        });

        // Instant validation on input blur
        const fields = contactForm.querySelectorAll('input[required], textarea[required]');
        fields.forEach(field => {
            field.addEventListener('blur', () => {
                if (field.value.trim() === '') {
                    field.parentElement.classList.add('invalid');
                } else {
                    field.parentElement.classList.remove('invalid');
                }
            });
            field.addEventListener('input', () => {
                if (field.value.trim() !== '') {
                    field.parentElement.classList.remove('invalid');
                }
            });
        });
    }


    /* ==========================================
       10. NEWSLETTER FOOTER FORM
       ========================================== */
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterSuccess = document.getElementById('newsletter-success');

    if (newsletterForm && newsletterSuccess) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            
            if (emailInput && emailInput.value.trim() !== '') {
                newsletterSuccess.style.display = 'block';
                emailInput.value = '';
                
                setTimeout(() => {
                    newsletterSuccess.style.display = 'none';
                }, 4000);
            }
        });
    }

});
