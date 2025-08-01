// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the app
    initializeApp();
});

function initializeApp() {
    // Set up navigation functionality
    setupNavigation();
    
    // Set up grid item interactions
    setupGridInteractions();
    
    // Set up button interactions
    setupButtonInteractions();
    
    // Update time in status bar
    updateTime();
    setInterval(updateTime, 60000); // Update every minute
    
    // Add some sample data updates
    setupDataUpdates();
}

function setupNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const navItems = document.querySelectorAll('.nav-item');
    
    // Bottom navigation tabs
    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            navTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Handle navigation (you can expand this for different sections)
            const tabName = this.getAttribute('data-tab');
            handleNavigation(tabName);
        });
    });
    
    // Grid navigation items
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            handleSectionNavigation(section);
        });
    });
}

function setupGridInteractions() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

function setupButtonInteractions() {
    const viewJobsBtn = document.querySelector('.view-jobs-btn');
    
    if (viewJobsBtn) {
        viewJobsBtn.addEventListener('click', function() {
            // Simulate loading state
            this.textContent = 'Loading...';
            this.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                this.textContent = 'View jobs';
                this.disabled = false;
                showNotification('Jobs loaded successfully!');
            }, 1500);
        });
    }
}

function setupDataUpdates() {
    // Simulate real-time data updates
    setInterval(() => {
        updatePerformanceData();
    }, 30000); // Update every 30 seconds
}

function updateTime() {
    const timeElement = document.querySelector('.status-left');
    if (timeElement) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        timeElement.textContent = timeString;
    }
}

function updatePerformanceData() {
    const performanceNumbers = document.querySelectorAll('.performance-number');
    
    performanceNumbers.forEach(number => {
        const currentValue = parseInt(number.textContent);
        const variation = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const newValue = Math.max(0, currentValue + variation);
        
        // Animate the number change
        animateNumberChange(number, currentValue, newValue);
    });
}

function animateNumberChange(element, startValue, endValue) {
    const duration = 500;
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentValue = Math.floor(startValue + (endValue - startValue) * progress);
        element.textContent = currentValue;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function handleNavigation(tabName) {
    console.log(`Navigating to: ${tabName}`);
    
    // You can implement different views here
    switch(tabName) {
        case 'home':
            showHomeView();
            break;
        case 'jobs':
            showJobsView();
            break;
        case 'clients':
            showClientsView();
            break;
        case 'more':
            showMoreView();
            break;
    }
}

function handleSectionNavigation(section) {
    console.log(`Opening section: ${section}`);
    
    // Add visual feedback
    const element = document.querySelector(`[data-section="${section}"]`);
    if (element) {
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 150);
    }
    
    // You can implement different section views here
    switch(section) {
        case 'jobs':
            showNotification('Opening Jobs section...');
            break;
        case 'clients':
            showNotification('Opening Clients section...');
            break;
        case 'messages':
            showNotification('Opening Messages section...');
            break;
        case 'reports':
            showNotification('Opening Reports section...');
            break;
    }
}

function showHomeView() {
    // Home view is already visible
    console.log('Home view active');
}

function showJobsView() {
    showNotification('Jobs view coming soon!');
}

function showClientsView() {
    showNotification('Clients view coming soon!');
}

function showMoreView() {
    showNotification('More options coming soon!');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #ff6b35;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add touch support for mobile devices
function addTouchSupport() {
    const touchElements = document.querySelectorAll('.nav-item, .nav-tab, .view-jobs-btn');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Initialize touch support
addTouchSupport();

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowLeft':
            navigateTab(-1);
            break;
        case 'ArrowRight':
            navigateTab(1);
            break;
        case 'Enter':
            activateCurrentTab();
            break;
    }
});

function navigateTab(direction) {
    const tabs = document.querySelectorAll('.nav-tab');
    const currentTab = document.querySelector('.nav-tab.active');
    const currentIndex = Array.from(tabs).indexOf(currentTab);
    const newIndex = (currentIndex + direction + tabs.length) % tabs.length;
    
    tabs[currentIndex].classList.remove('active');
    tabs[newIndex].classList.add('active');
}

function activateCurrentTab() {
    const currentTab = document.querySelector('.nav-tab.active');
    if (currentTab) {
        currentTab.click();
    }
}