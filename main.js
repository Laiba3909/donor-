// Main JavaScript File for Care & Share Donation Platform

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPageLoader();
    initNavbar();
    initStatisticsCounter();
    initTestimonialSlider();
    initScrollToTop();
    initModals();
    initCaseCards();
    initScrollAnimations();
    initFormValidation();
    initFiltering();
});

// Page Loader
function initPageLoader() {
    const pageLoader = document.querySelector('.page-loader');
    
    if (pageLoader) {
        // Hide loader after page is fully loaded
        window.addEventListener('load', function() {
            setTimeout(function() {
                pageLoader.classList.add('fade-out');
                
                // Remove from DOM after animation
                setTimeout(function() {
                    pageLoader.style.display = 'none';
                }, 500);
            }, 800);
        });
    }
}

// Navbar Functionality
function initNavbar() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navbar = document.querySelector('.navbar');
    
    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                
                // Reset hamburger icon
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Set active nav link based on current page
    setActiveNavLink();
}

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        
        // Remove active class from all links
        link.classList.remove('active');
        
        // Add active class to current page link
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
        
        // Special case for index.html (home)
        if (currentPage === '' || currentPage === 'index.html' && linkPage === 'index.html') {
            link.classList.add('active');
        }
    });
}

function updateActiveNavLink() {
    // This function would update nav links based on scroll position for single page navigation
    // For multi-page site, we rely on setActiveNavLink()
}

// Animated Statistics Counter
function initStatisticsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        // Check if element is in viewport
        const isInViewport = (element) => {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        };
        
        // Animate counter
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-count'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                
                if (current >= target) {
                    element.textContent = formatNumber(target);
                    clearInterval(timer);
                } else {
                    element.textContent = formatNumber(Math.floor(current));
                }
            }, 16);
        };
        
        // Format number with commas
        const formatNumber = (num) => {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        };
        
        // Check on scroll if counters are in view
        let animated = false;
        
        const checkCounters = () => {
            if (!animated && isInViewport(statNumbers[0])) {
                statNumbers.forEach(stat => {
                    animateCounter(stat);
                });
                animated = true;
            }
        };
        
        // Initial check
        checkCounters();
        
        // Check on scroll
        window.addEventListener('scroll', checkCounters);
    }
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (testimonialCards.length > 0) {
        let currentSlide = 0;
        
        // Show slide function
        const showSlide = (index) => {
            // Hide all slides
            testimonialCards.forEach(card => {
                card.classList.remove('active');
            });
            
            // Remove active class from all dots
            dots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            // Show current slide and activate dot
            testimonialCards[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        };
        
        // Next slide
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                let nextIndex = currentSlide + 1;
                if (nextIndex >= testimonialCards.length) nextIndex = 0;
                showSlide(nextIndex);
            });
        }
        
        // Previous slide
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                let prevIndex = currentSlide - 1;
                if (prevIndex < 0) prevIndex = testimonialCards.length - 1;
                showSlide(prevIndex);
            });
        }
        
        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });
        
        // Auto slide every 5 seconds
        setInterval(() => {
            let nextIndex = currentSlide + 1;
            if (nextIndex >= testimonialCards.length) nextIndex = 0;
            showSlide(nextIndex);
        }, 5000);
    }
}

// Scroll to Top Button
function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-to-top');
    
    if (scrollBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top when clicked
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Modal Functionality
function initModals() {
    const donationModal = document.getElementById('donationModal');
    const modalCloseButtons = document.querySelectorAll('.modal-close');
    const viewDashboardBtn = document.getElementById('viewDashboardBtn');
    
    // Close modal function
    const closeModal = (modal) => {
        if (modal) {
            modal.classList.remove('active');
        }
    };
    
    // Open modal function (for donation confirmation)
    const openModal = (modal) => {
        if (modal) {
            modal.classList.add('active');
        }
    };
    
    // Close modal when clicking close button
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Close modal when clicking outside
    if (donationModal) {
        donationModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    }
    
    // Redirect to dashboard when clicking "View Dashboard" button
    if (viewDashboardBtn) {
        viewDashboardBtn.addEventListener('click', function() {
            window.location.href = 'dashboard.html';
        });
    }
    
    // Simulate donation form submission
    const donationForm = document.getElementById('donationForm');
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success modal
            openModal(donationModal);
            
            // Reset form
            this.reset();
        });
    }
}

// Initialize Case Cards
function initCaseCards() {
    const casesGrid = document.querySelector('.cases-grid');
    
    if (casesGrid) {
        // Sample case data
        const cases = [
            {
                id: 1,
                title: "Medical Treatment for Child",
                description: "8-year-old needs urgent heart surgery. Family cannot afford the medical expenses.",
                image: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800",
                required: 15000,
                raised: 10500,
                category: "medical",
                verified: true
            },
            {
                id: 2,
                title: "Education for Orphaned Siblings",
                description: "Three siblings lost both parents and need support to continue their education.",
                image: "https://images.pexels.com/photos/6146970/pexels-photo-6146970.jpeg?auto=compress&cs=tinysrgb&w=800",
                required: 8000,
                raised: 4200,
                category: "education",
                verified: true
            },
            {
                id: 3,
                title: "Flood Relief for Village",
                description: "Entire village affected by floods needs food, water, and basic supplies.",
                image: "https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=800",
                required: 25000,
                raised: 18200,
                category: "emergency",
                verified: true
            }
        ];
        
        // Clear existing content
        casesGrid.innerHTML = '';
        
        // Create case cards
        cases.forEach(caseItem => {
            const progressPercent = (caseItem.raised / caseItem.required) * 100;
            
            const caseCard = document.createElement('div');
            caseCard.className = 'case-card';
            caseCard.setAttribute('data-category', caseItem.category);
            
            caseCard.innerHTML = `
                <div class="case-image">
                    <img src="${caseItem.image}" alt="${caseItem.title}">
                </div>
                <div class="case-content">
                    <div class="case-header">
                        <h3 class="case-title">${caseItem.title}</h3>
                        ${caseItem.verified ? '<span class="verification-badge"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                    </div>
                    <p class="case-description">${caseItem.description}</p>
                    <div class="case-progress">
                        <div class="progress-label">
                            <span>Raised: $${caseItem.raised.toLocaleString()}</span>
                            <span>Goal: $${caseItem.required.toLocaleString()}</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressPercent}%"></div>
                        </div>
                    </div>
                    <div class="case-footer">
                        <div class="case-amount">$${caseItem.required.toLocaleString()} <span>needed</span></div>
                        <a href="case-details.html?id=${caseItem.id}" class="btn btn-primary">View Case</a>
                    </div>
                </div>
            `;
            
            casesGrid.appendChild(caseCard);
        });
        
        // Animate progress bars after a delay
        setTimeout(() => {
            const progressBars = document.querySelectorAll('.progress-fill');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 300);
            });
        }, 500);
    }
}

// Scroll Animations
function initScrollAnimations() {
    // Elements to animate on scroll
    const animateElements = document.querySelectorAll('.step-card, .case-card, .stat-card');
    
    // Check if element is in viewport
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85
        );
    };
    
    // Add animation class when element is in viewport
    const handleScrollAnimation = () => {
        animateElements.forEach(element => {
            if (isInViewport(element) && !element.classList.contains('animated')) {
                element.classList.add('animated');
            }
        });
    };
    
    // Initial check
    handleScrollAnimation();
    
    // Check on scroll
    window.addEventListener('scroll', handleScrollAnimation);
}

// Form Validation
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    const donationForm = document.getElementById('donationForm');
    
    // Validate contact form
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const nameInput = this.querySelector('#name');
            const emailInput = this.querySelector('#email');
            const messageInput = this.querySelector('#message');
            
            // Reset errors
            resetErrors(this);
            
            // Validate name
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Name is required');
                isValid = false;
            }
            
            // Validate email
            if (!emailInput.value.trim()) {
                showError(emailInput, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate message
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Message is required');
                isValid = false;
            } else if (messageInput.value.trim().length < 10) {
                showError(messageInput, 'Message must be at least 10 characters');
                isValid = false;
            }
            
            // If valid, submit form (simulate)
            if (isValid) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'form-success';
                successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Your message has been sent successfully! We will respond within 24 hours.';
                successMsg.style.cssText = 'background-color: #d5f4e6; color: #27ae60; padding: 15px; border-radius: 8px; margin-top: 20px; text-align: center;';
                
                // Remove existing success message if any
                const existingSuccess = this.querySelector('.form-success');
                if (existingSuccess) existingSuccess.remove();
                
                this.appendChild(successMsg);
                
                // Reset form
                setTimeout(() => {
                    this.reset();
                    successMsg.remove();
                }, 5000);
            }
            
            return false;
        });
    }
    
    // Validate donation form
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const amountInput = this.querySelector('#amount');
            const nameInput = this.querySelector('#donorName');
            const emailInput = this.querySelector('#donorEmail');
            
            // Reset errors
            resetErrors(this);
            
            // Validate name
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Name is required');
                isValid = false;
            }
            
            // Validate email
            if (!emailInput.value.trim()) {
                showError(emailInput, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate amount
            if (!amountInput.value.trim()) {
                showError(amountInput, 'Donation amount is required');
                isValid = false;
            } else if (parseFloat(amountInput.value) < 5) {
                showError(amountInput, 'Minimum donation amount is $5');
                isValid = false;
            }
            
            // If valid, show success modal
            if (isValid) {
                const donationModal = document.getElementById('donationModal');
                if (donationModal) {
                    donationModal.classList.add('active');
                }
                
                // Reset form
                this.reset();
            }
            
            return false;
        });
    }
    
    // Helper function to validate email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Helper function to show error
    function showError(input, message) {
        input.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 0.9rem; margin-top: 5px;';
        
        input.parentNode.appendChild(errorDiv);
    }
    
    // Helper function to reset errors
    function resetErrors(form) {
        // Remove error classes
        const errorInputs = form.querySelectorAll('.error');
        errorInputs.forEach(input => {
            input.classList.remove('error');
        });
        
        // Remove error messages
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => {
            msg.remove();
        });
    }
}

// Case Filtering
function initFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const caseCards = document.querySelectorAll('.case-card');
    
    if (filterButtons.length > 0 && caseCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Show/hide case cards based on filter
                caseCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        
                        // Add fade in animation
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// Initialize Dashboard functionality
function initDashboard() {
    const dashboardTabs = document.querySelectorAll('.dashboard-tab');
    const dashboardSections = document.querySelectorAll('.dashboard-section');
    
    if (dashboardTabs.length > 0) {
        dashboardTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const target = this.getAttribute('data-target');
                
                // Remove active class from all tabs
                dashboardTabs.forEach(t => {
                    t.classList.remove('active');
                });
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Hide all sections
                dashboardSections.forEach(section => {
                    section.classList.remove('active');
                });
                
                // Show target section
                const targetSection = document.getElementById(target);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
            });
        });
    }
}

// Initialize Admin Dashboard functionality
function initAdminDashboard() {
    const approveButtons = document.querySelectorAll('.approve-btn');
    const rejectButtons = document.querySelectorAll('.reject-btn');
    
    // Approve case
    approveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const caseId = this.getAttribute('data-case-id');
            
            // Show confirmation
            if (confirm('Are you sure you want to approve this case?')) {
                // Update UI
                const caseRow = this.closest('tr');
                caseRow.querySelector('.status-badge').textContent = 'Approved';
                caseRow.querySelector('.status-badge').className = 'status-badge status-approved';
                
                // Remove action buttons
                const actionsCell = caseRow.querySelector('.actions');
                actionsCell.innerHTML = '<span class="text-muted">Case Approved</span>';
                
                // Show notification
                showNotification('Case has been approved successfully.', 'success');
            }
        });
    });
    
    // Reject case
    rejectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const caseId = this.getAttribute('data-case-id');
            
            // Show confirmation
            if (confirm('Are you sure you want to reject this case?')) {
                // Update UI
                const caseRow = this.closest('tr');
                caseRow.querySelector('.status-badge').textContent = 'Rejected';
                caseRow.querySelector('.status-badge').className = 'status-badge status-rejected';
                
                // Remove action buttons
                const actionsCell = caseRow.querySelector('.actions');
                actionsCell.innerHTML = '<span class="text-muted">Case Rejected</span>';
                
                // Show notification
                showNotification('Case has been rejected.', 'warning');
            }
        });
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#d5f4e6' : type === 'warning' ? '#fef9e7' : '#e8f4fc'};
        color: ${type === 'success' ? '#27ae60' : type === 'warning' ? '#f39c12' : '#3498db'};
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        max-width: 400px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Add to body
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
    
    // Add keyframes for animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    
    document.head.appendChild(style);
}

// Export functions for use in other pages
window.CareShare = {
    initDashboard,
    initAdminDashboard,
    showNotification
};