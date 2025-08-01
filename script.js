// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initializeNavigation();
    initializeAnimations();
    updateTime();
    
    // Update time every minute
    setInterval(updateTime, 60000);
});

// Navigation functionality
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const navCards = document.querySelectorAll('.nav-card');
    const viewJobsBtn = document.querySelector('.view-jobs-btn');
    
    // Bottom navigation click handlers
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.dataset.page;
            handleNavigation(page);
            
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Navigation cards click handlers
    navCards.forEach(card => {
        card.addEventListener('click', function() {
            const page = this.dataset.page;
            handleNavigation(page);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // View jobs button
    if (viewJobsBtn) {
        viewJobsBtn.addEventListener('click', function() {
            handleNavigation('jobs');
            
            // Visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    }
}

// Handle navigation to different pages
function handleNavigation(page) {
    console.log(`Navigating to: ${page}`);
    
    // In a real app, this would handle routing
    // For now, we'll just show a notification
    showNotification(`Navigating to ${page.charAt(0).toUpperCase() + page.slice(1)}`);
    
    // You can add page-specific logic here
    switch(page) {
        case 'home':
            // Already on home page
            break;
        case 'jobs':
            // Navigate to jobs page
            loadJobsPage();
            break;
        case 'clients':
            // Navigate to clients page
            loadClientsPage();
            break;
        case 'messages':
            // Navigate to messages page
            loadMessagesPage();
            break;
        case 'reports':
            // Navigate to reports page
            loadReportsPage();
            break;
        case 'more':
            // Show more options
            showMoreOptions();
            break;
        default:
            console.log('Unknown page:', page);
    }
}

// Page loading functions (placeholders for future implementation)
function loadJobsPage() {
    console.log('Loading jobs page...');
    // This would typically load job data and update the UI
}

function loadClientsPage() {
    console.log('Loading clients page...');
    // This would typically load client data and update the UI
}

function loadMessagesPage() {
    console.log('Loading messages page...');
    // This would typically load messages and update the UI
}

function loadReportsPage() {
    console.log('Loading reports page...');
    // This would typically load report data and update the UI
}

function showMoreOptions() {
    console.log('Showing more options...');
    // This would typically show a menu or additional options
}

// Show notification (simple implementation)
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// Initialize animations
function initializeAnimations() {
    // Add staggered animation to cards
    const cards = document.querySelectorAll('.nav-card, .performance-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Add hover effects to performance cards
    const performanceCards = document.querySelectorAll('.performance-card');
    performanceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// Update time in header
function updateTime() {
    const timeElement = document.querySelector('.time');
    if (timeElement) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: false
        });
        timeElement.textContent = timeString;
    }
}

// Add touch feedback for mobile devices
function addTouchFeedback() {
    const interactiveElements = document.querySelectorAll('.nav-card, .nav-item, .view-jobs-btn, .performance-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.7';
        });
        
        element.addEventListener('touchend', function() {
            this.style.opacity = '';
        });
        
        element.addEventListener('touchcancel', function() {
            this.style.opacity = '';
        });
    });
}

// Initialize touch feedback on mobile
if ('ontouchstart' in window) {
    addTouchFeedback();
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    const focusedElement = document.activeElement;
    
    if (e.key === 'Enter' || e.key === ' ') {
        if (focusedElement.classList.contains('nav-card') || 
            focusedElement.classList.contains('nav-item') || 
            focusedElement.classList.contains('view-jobs-btn')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Make elements focusable for keyboard navigation
function initializeKeyboardNavigation() {
    const interactiveElements = document.querySelectorAll('.nav-card, .nav-item, .view-jobs-btn');
    interactiveElements.forEach(element => {
        if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }
    });
}

// Initialize keyboard navigation
initializeKeyboardNavigation();

// Performance data simulation (for demo purposes)
function updatePerformanceData() {
    const performanceNumbers = document.querySelectorAll('.performance-number');
    
    // Simulate real-time data updates
    setInterval(() => {
        performanceNumbers.forEach(numberElement => {
            const currentValue = parseInt(numberElement.textContent);
            const label = numberElement.nextElementSibling.textContent.toLowerCase();
            
            // Small random changes for demo
            if (Math.random() > 0.7) { // 30% chance of update
                let newValue = currentValue;
                if (label === 'ongoing') {
                    newValue = Math.max(0, currentValue + (Math.random() > 0.5 ? 1 : -1));
                } else if (label === 'completed') {
                    newValue = currentValue + (Math.random() > 0.8 ? 1 : 0);
                }
                
                if (newValue !== currentValue) {
                    animateNumberChange(numberElement, currentValue, newValue);
                }
            }
        });
    }, 30000); // Update every 30 seconds
}

// Animate number changes
function animateNumberChange(element, from, to) {
    const duration = 500;
    const startTime = performance.now();
    
    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.round(from + (to - from) * progress);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

// Initialize performance data updates
updatePerformanceData();