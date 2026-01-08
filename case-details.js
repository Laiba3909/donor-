// Case Details Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initCaseDetailsPage();
});

function initCaseDetailsPage() {
    // Get case ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const caseId = urlParams.get('id') || '1';
    
    // Load case data based on ID
    loadCaseData(caseId);
    
    // Initialize interactivity
    initGallery();
    initDonationButtons();
    initQuickDonation();
    initUpdates();
    initPrint();
    initShare();
    
    // Initialize modals
    initModals();
}

function loadCaseData(caseId) {
    // Case data (in real app, this would come from an API)
    const cases = {
        '1': {
            id: 1,
            title: "Heart Surgery for 8-Year-Old Ali",
            description: "8-year-old needs urgent heart surgery. Family cannot afford the $15,000 medical expenses.",
            image: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=1200",
            required: 15000,
            raised: 10500,
            category: "medical",
            location: "Lahore, Pakistan",
            caseId: "CS-2023-001",
            story: `Ali is an 8-year-old boy from Lahore, Pakistan, who was diagnosed with a congenital heart defect at birth. His condition, Tetralogy of Fallot, requires urgent surgical intervention to correct.

Ali's father works as a day laborer, earning approximately $150 per month, while his mother is a homemaker taking care of Ali and his two younger siblings. The family lives in a small rented house and struggles to meet basic needs, let alone afford the $15,000 required for Ali's life-saving surgery.

Without this surgery, Ali's condition will continue to deteriorate, limiting his physical activities and potentially shortening his life expectancy. The surgery has a 95% success rate and would allow Ali to live a normal, healthy life.`,
            medicalDetails: [
                "Diagnosis: Tetralogy of Fallot (Congenital Heart Defect)",
                "Required Procedure: Complete Surgical Repair",
                "Hospital: Children's Hospital Lahore",
                "Surgeon: Dr. Ahmed Raza (Pediatric Cardiothoracic Surgeon)",
                "Success Rate: 95%",
                "Recovery Time: 6-8 weeks"
            ],
            donors: 124,
            shares: 256,
            views: 1200,
            daysLeft: 45,
            verifiedDate: "Nov 1, 2023",
            verifiedBy: "Dr. Sarah Williams"
        },
        '2': {
            id: 2,
            title: "Education for Orphaned Siblings",
            description: "Three siblings lost both parents and need support to continue their education.",
            image: "https://images.pexels.com/photos/6146970/pexels-photo-6146970.jpeg?auto=compress&cs=tinysrgb&w=1200",
            required: 8000,
            raised: 4200,
            category: "education",
            location: "Dhaka, Bangladesh",
            caseId: "CS-2023-002"
        },
        '3': {
            id: 3,
            title: "Flood Relief for Village",
            description: "Entire village affected by floods needs food, water, and basic supplies.",
            image: "https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=1200",
            required: 25000,
            raised: 18200,
            category: "emergency",
            location: "Sylhet, Bangladesh",
            caseId: "CS-2023-003"
        }
    };
    
    const caseData = cases[caseId] || cases['1'];
    
    // Update page with case data
    updatePageWithCaseData(caseData);
}

function updatePageWithCaseData(caseData) {
    // Update title
    document.title = `${caseData.title} | Care & Share`;
    
    // Update hero section
    const titleElement = document.querySelector('.case-title-section h1');
    if (titleElement) {
        titleElement.textContent = caseData.title;
    }
    
    // Update category badge
    const categoryElement = document.querySelector('.case-category');
    if (categoryElement) {
        categoryElement.innerHTML = `<i class="fas fa-${getCategoryIcon(caseData.category)}"></i> ${getCategoryName(caseData.category)}`;
        categoryElement.className = `case-category ${caseData.category}`;
    }
    
    // Update location and ID
    const locationElement = document.querySelector('.case-location');
    if (locationElement && caseData.location) {
        locationElement.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${caseData.location}`;
    }
    
    const idElement = document.querySelector('.case-id');
    if (idElement && caseData.caseId) {
        idElement.innerHTML = `<i class="fas fa-hashtag"></i> ${caseData.caseId}`;
    }
    
    // Update main image
    const mainImage = document.querySelector('.main-image img');
    if (mainImage && caseData.image) {
        mainImage.src = caseData.image;
        mainImage.alt = caseData.title;
    }
    
    // Update progress
    const progressPercent = (caseData.raised / caseData.required) * 100;
    
    const raisedElement = document.querySelector('.amount-raised h4:first-child');
    if (raisedElement) {
        raisedElement.textContent = `$${caseData.raised.toLocaleString()}`;
    }
    
    const goalElement = document.querySelector('.amount-raised h4:last-child');
    if (goalElement) {
        goalElement.textContent = `$${caseData.required.toLocaleString()}`;
    }
    
    const progressFill = document.querySelector('.progress-bar-large .progress-fill');
    if (progressFill) {
        progressFill.style.width = `${progressPercent}%`;
        const percentElement = progressFill.querySelector('.progress-percent');
        if (percentElement) {
            percentElement.textContent = `${Math.round(progressPercent)}%`;
        }
    }
    
    // Update stats
    const donorsElement = document.querySelector('.stat:first-child h5');
    if (donorsElement && caseData.donors) {
        donorsElement.textContent = caseData.donors.toLocaleString();
    }
    
    const sharesElement = document.querySelector('.stat:nth-child(2) h5');
    if (sharesElement && caseData.shares) {
        sharesElement.textContent = caseData.shares.toLocaleString();
    }
    
    const viewsElement = document.querySelector('.stat:last-child h5');
    if (viewsElement && caseData.views) {
        viewsElement.textContent = caseData.views >= 1000 ? `${(caseData.views / 1000).toFixed(1)}K` : caseData.views;
    }
    
    // Update days left
    const daysLeftElement = document.querySelector('.days-left span');
    if (daysLeftElement && caseData.daysLeft) {
        daysLeftElement.textContent = `${caseData.daysLeft} days left`;
    }
    
    // Update verification details
    const verifiedDateElement = document.querySelector('.verification-footer p:first-child');
    if (verifiedDateElement && caseData.verifiedDate) {
        verifiedDateElement.innerHTML = `<i class="fas fa-calendar-check"></i> Verified on: ${caseData.verifiedDate}`;
    }
    
    const verifiedByElement = document.querySelector('.verification-footer p:last-child');
    if (verifiedByElement && caseData.verifiedBy) {
        verifiedByElement.innerHTML = `<i class="fas fa-user-check"></i> Verified by: ${caseData.verifiedBy}`;
    }
    
    // Update story if available
    if (caseData.story) {
        const storyElement = document.querySelector('.story-content');
        if (storyElement) {
            const paragraphs = caseData.story.split('\n\n');
            let storyHTML = '';
            
            paragraphs.forEach(paragraph => {
                storyHTML += `<p>${paragraph}</p>`;
            });
            
            if (caseData.medicalDetails) {
                storyHTML += `
                    <h3>Medical Details</h3>
                    <ul class="medical-details">
                        ${caseData.medicalDetails.map(detail => `<li><strong>${detail.split(':')[0]}:</strong> ${detail.split(':')[1]}</li>`).join('')}
                    </ul>
                `;
            }
            
            storyElement.innerHTML = storyHTML;
        }
    }
}

function getCategoryIcon(category) {
    const icons = {
        'medical': 'heartbeat',
        'education': 'graduation-cap',
        'emergency': 'first-aid',
        'livelihood': 'briefcase',
        'children': 'child'
    };
    return icons[category] || 'heart';
}

function getCategoryName(category) {
    const names = {
        'medical': 'Medical',
        'education': 'Education',
        'emergency': 'Emergency',
        'livelihood': 'Livelihood',
        'children': 'Children'
    };
    return names[category] || category;
}

function initGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.querySelector('.main-image img');
    const viewGalleryBtn = document.querySelector('.view-gallery-btn');
    const galleryModal = document.querySelector('.gallery-modal');
    const closeModalBtn = document.querySelector('.gallery-modal-close');
    
    // Thumbnail click
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src.replace('w=400', 'w=1200');
            
            // Update main image
            mainImage.src = imgSrc;
            
            // Update active thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // View gallery button
    if (viewGalleryBtn) {
        viewGalleryBtn.addEventListener('click', function() {
            openGalleryModal();
        });
    }
    
    // Close modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeGalleryModal);
    }
    
    // Close modal on outside click
    if (galleryModal) {
        galleryModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeGalleryModal();
            }
        });
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && galleryModal.classList.contains('active')) {
            closeGalleryModal();
        }
    });
}

function openGalleryModal() {
    const galleryModal = document.querySelector('.gallery-modal');
    const galleryBody = document.querySelector('.gallery-modal-body');
    const thumbnails = document.querySelectorAll('.thumbnail img');
    
    // Create gallery content
    let galleryHTML = '<div class="gallery-grid">';
    
    thumbnails.forEach((thumb, index) => {
        const imgSrc = thumb.src.replace('w=400', 'w=800');
        galleryHTML += `
            <div class="gallery-item">
                <img src="${imgSrc}" alt="Gallery Image ${index + 1}">
            </div>
        `;
    });
    
    galleryHTML += '</div>';
    
    galleryBody.innerHTML = galleryHTML;
    galleryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    const galleryModal = document.querySelector('.gallery-modal');
    galleryModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function initDonationButtons() {
    const donateButtons = document.querySelectorAll('.btn-donate-now, .case-cta .btn-primary');
    
    donateButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openDonationModal();
        });
    });
}

function openDonationModal() {
    // In a real app, this would redirect to donate.html with case ID
    // For demo purposes, we'll show a message
    showNotification('Redirecting to donation page...', 'info');
    
    setTimeout(() => {
        window.location.href = `donate.html?case=${getCaseIdFromURL()}`;
    }, 1000);
}

function getCaseIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id') || '1';
}

function initQuickDonation() {
    const quickAmounts = document.querySelectorAll('.quick-amount');
    const customAmountInput = document.querySelector('.custom-amount-input input');
    const quickDonateButton = document.querySelector('.btn-quick-donate');
    
    // Quick amount selection
    quickAmounts.forEach(amount => {
        amount.addEventListener('click', function() {
            quickAmounts.forEach(a => a.classList.remove('active'));
            this.classList.add('active');
            
            // Clear custom amount input
            if (customAmountInput) {
                customAmountInput.value = '';
            }
        });
    });
    
    // Custom amount input
    if (customAmountInput) {
        customAmountInput.addEventListener('focus', function() {
            quickAmounts.forEach(a => a.classList.remove('active'));
        });
        
        customAmountInput.addEventListener('input', function() {
            const value = parseFloat(this.value) || 0;
            if (value >= 5) {
                // In a real app, update donation amount
            }
        });
    }
    
    // Quick donate button
    if (quickDonateButton) {
        quickDonateButton.addEventListener('click', function() {
            const selectedAmount = document.querySelector('.quick-amount.active');
            const customAmount = customAmountInput ? parseFloat(customAmountInput.value) : 0;
            
            let amount = 0;
            
            if (selectedAmount) {
                amount = parseFloat(selectedAmount.textContent.replace('$', ''));
            } else if (customAmount >= 5) {
                amount = customAmount;
            }
            
            if (amount >= 5) {
                processQuickDonation(amount);
            } else {
                showNotification('Please select or enter an amount of at least $5', 'error');
            }
        });
    }
}

function processQuickDonation(amount) {
    // Show loading state
    const button = document.querySelector('.btn-quick-donate');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification(`Thank you for your donation of $${amount}! You will receive a confirmation email shortly.`, 'success');
        
        // Update progress (in a real app, this would come from the server)
        updateDonationProgress(amount);
        
        // Reset button
        button.innerHTML = originalText;
        button.disabled = false;
        
        // Clear selection
        document.querySelectorAll('.quick-amount').forEach(a => a.classList.remove('active'));
        const customInput = document.querySelector('.custom-amount-input input');
        if (customInput) customInput.value = '';
    }, 2000);
}

function updateDonationProgress(additionalAmount) {
    // This is a demo function - in real app, this would come from server
    
    // Update raised amount
    const raisedElement = document.querySelector('.amount-raised h4:first-child');
    if (raisedElement) {
        const currentRaised = parseFloat(raisedElement.textContent.replace('$', '').replace(',', ''));
        const newRaised = currentRaised + additionalAmount;
        raisedElement.textContent = `$${newRaised.toLocaleString()}`;
    }
    
    // Update progress bar
    const goalElement = document.querySelector('.amount-raised h4:last-child');
    if (goalElement) {
        const goal = parseFloat(goalElement.textContent.replace('$', '').replace(',', ''));
        const newProgress = ((newRaised) / goal) * 100;
        
        const progressFill = document.querySelector('.progress-bar-large .progress-fill');
        if (progressFill) {
            progressFill.style.width = `${newProgress}%`;
            const percentElement = progressFill.querySelector('.progress-percent');
            if (percentElement) {
                percentElement.textContent = `${Math.round(newProgress)}%`;
            }
        }
    }
    
    // Update donor count
    const donorsElement = document.querySelector('.stat:first-child h5');
    if (donorsElement) {
        const currentDonors = parseInt(donorsElement.textContent.replace(',', ''));
        donorsElement.textContent = (currentDonors + 1).toLocaleString();
    }
}

function initUpdates() {
    // In a real app, this would load updates from an API
    // For demo, we'll just add click handlers to any update expansion buttons
    
    const updateItems = document.querySelectorAll('.update-item');
    
    updateItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });
}

function initPrint() {
    // Add print functionality to any print buttons
    const printButtons = document.querySelectorAll('[onclick*="print"]');
    
    printButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            window.print();
        });
    });
}

function initShare() {
    const shareButton = document.querySelector('.btn-share');
    
    if (shareButton) {
        shareButton.addEventListener('click', function() {
            shareCase();
        });
    }
    
    // Also hook up the share button in CTA section
    const ctaShareButton = document.querySelector('.case-cta .btn-secondary');
    if (ctaShareButton) {
        ctaShareButton.addEventListener('click', function(e) {
            e.preventDefault();
            shareCase();
        });
    }
}

function shareCase() {
    const caseTitle = document.querySelector('.case-title-section h1').textContent;
    const caseUrl = window.location.href;
    
    // Create share text
    const shareText = `Help support "${caseTitle}" on Care & Share - ${caseUrl}`;
    
    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share({
            title: caseTitle,
            text: `Help support "${caseTitle}" on Care & Share`,
            url: caseUrl
        })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing:', error));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText)
            .then(() => {
                showNotification('Link copied to clipboard! Share it with your friends.', 'success');
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
                // Fallback to alert
                alert(`Share this link: ${caseUrl}`);
            });
    }
}

function initModals() {
    // Any additional modal initialization
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#d5f4e6' : type === 'error' ? '#fdeaea' : '#e8f4fc'};
        color: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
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
    
    // Add animation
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
    
    document.body.appendChild(notification);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 300);
        }
    }, 5000);
}

// Add CSS for gallery grid in modal
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 20px;
        }
        
        .gallery-item {
            border-radius: 8px;
            overflow: hidden;
            cursor: pointer;
            transition: transform 0.3s ease;
        }
        
        .gallery-item:hover {
            transform: scale(1.05);
        }
        
        .gallery-item img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            display: block;
        }
        
        @media (max-width: 768px) {
            .gallery-grid {
                grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            }
            
            .gallery-item img {
                height: 150px;
            }
        }
    `;
    document.head.appendChild(style);
});