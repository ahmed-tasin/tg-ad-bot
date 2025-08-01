// Telegram Web App initialization
let tg = window.Telegram.WebApp;
let user = tg.initDataUnsafe?.user;

// API Configuration
const API_BASE_URL = '/api'; // Relative URL for same-origin requests
let currentUser = null;
let adWatchTimer = null;
let monetagManager = null;

// DOM Elements
const elements = {
    userName: document.getElementById('userName'),
    userStatus: document.getElementById('userStatus'),
    userBalance: document.getElementById('userBalance'),
    adsWatched: document.getElementById('adsWatched'),
    totalEarned: document.getElementById('totalEarned'),
    nextAdTimer: document.getElementById('nextAdTimer'),
    watchAdBtn: document.getElementById('watchAdBtn'),
    btnText: document.getElementById('btnText'),
    adStatus: document.getElementById('adStatus'),
    activityList: document.getElementById('activityList'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    refreshBtn: document.getElementById('refreshBtn'),
    helpBtn: document.getElementById('helpBtn')
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initializing...');
    
    // Configure Telegram Web App
    tg.ready();
    tg.expand();
    
    // Set theme
    document.body.style.backgroundColor = tg.backgroundColor || '#ffffff';
    
    // Initialize Monetag ad manager
    initializeMonetagManager();
    
    // Initialize user
    initializeUser();
    
    // Set up event listeners
    setupEventListeners();
    
    // Hide loading overlay after initialization
    setTimeout(() => {
        hideLoading();
    }, 1000);
});

// Initialize Monetag ad manager
function initializeMonetagManager() {
    try {
        monetagManager = window.createMonetagManager({
            onAdLoaded: function(adType) {
                console.log(`Monetag ad loaded: ${adType}`);
                elements.adStatus.innerHTML = '<div class="success">বিজ্ঞাপন লোড হয়েছে!</div>';
            },
            
            onAdShown: function(adType) {
                console.log(`Monetag ad shown: ${adType}`);
                elements.adStatus.innerHTML = '<div class="warning">বিজ্ঞাপন চলছে... সম্পূর্ণ দেখুন</div>';
            },
            
            onAdCompleted: function(adType) {
                console.log(`Monetag ad completed: ${adType}`);
                // Record ad view in backend
                recordAdView();
            },
            
            onAdFailed: function(errorType, errorMessage) {
                console.error(`Monetag ad failed: ${errorType} - ${errorMessage}`);
                showError('বিজ্ঞাপন লোড করতে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।');
                
                // Re-enable button
                elements.watchAdBtn.disabled = false;
                elements.btnText.textContent = 'বিজ্ঞাপন দেখুন';
            },
            
            onAdClosed: function(adType) {
                console.log(`Monetag ad closed: ${adType}`);
                elements.adStatus.innerHTML = '';
            }
        });
        
        console.log('Monetag manager initialized successfully');
    } catch (error) {
        console.error('Error initializing Monetag manager:', error);
        showError('বিজ্ঞাপন সিস্টেম ইনিশিয়ালাইজ করতে সমস্যা হয়েছে');
    }
}

// Initialize user data
async function initializeUser() {
    try {
        if (user) {
            // Update UI with user info
            elements.userName.textContent = `স্বাগতম ${user.first_name}!`;
            elements.userStatus.textContent = 'অনলাইন';
            
            // Register/login user
            await registerUser();
            
            // Load user data
            await loadUserData();
        } else {
            // Fallback for testing outside Telegram
            elements.userName.textContent = 'টেস্ট ব্যবহারকারী';
            elements.userStatus.textContent = 'টেস্ট মোড';
            
            // Use test user data
            currentUser = {
                telegram_id: 123456789,
                first_name: 'Test',
                username: 'testuser'
            };
            
            await loadUserData();
        }
    } catch (error) {
        console.error('Error initializing user:', error);
        showError('ব্যবহারকারী তথ্য লোড করতে সমস্যা হয়েছে');
    }
}

// Register user with backend
async function registerUser() {
    try {
        const userData = {
            telegram_id: user.id,
            username: user.username,
            first_name: user.first_name,
            last_name: user.last_name
        };
        
        const response = await fetch(`${API_BASE_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });
        
        if (response.ok) {
            currentUser = await response.json();
            console.log('User registered successfully:', currentUser);
        } else {
            throw new Error('Registration failed');
        }
    } catch (error) {
        console.error('Error registering user:', error);
        throw error;
    }
}

// Load user data from backend
async function loadUserData() {
    try {
        const telegramId = user?.id || currentUser?.telegram_id || 123456789;
        
        const response = await fetch(`${API_BASE_URL}/users/${telegramId}/balance`);
        
        if (response.ok) {
            const data = await response.json();
            updateUserStats(data);
            updateAdButton(data);
        } else {
            throw new Error('Failed to load user data');
        }
    } catch (error) {
        console.error('Error loading user data:', error);
        showError('ডেটা লোড করতে সমস্যা হয়েছে');
    }
}

// Update user statistics in UI
function updateUserStats(data) {
    elements.userBalance.textContent = `$${data.balance.toFixed(6)}`;
    elements.adsWatched.textContent = data.ads_watched.toString();
    elements.totalEarned.textContent = `$${data.total_earned.toFixed(6)}`;
    
    // Update next ad timer
    if (data.next_ad_available_in > 0) {
        startCountdown(data.next_ad_available_in);
    } else {
        elements.nextAdTimer.textContent = 'এখনই!';
        elements.nextAdTimer.style.color = '#28a745';
    }
}

// Update ad button state
function updateAdButton(data) {
    const canWatchAd = data.can_watch_ad;
    
    elements.watchAdBtn.disabled = !canWatchAd;
    
    if (canWatchAd) {
        elements.btnText.textContent = 'বিজ্ঞাপন দেখুন';
        elements.watchAdBtn.classList.remove('disabled');
        elements.adStatus.textContent = '';
    } else {
        elements.btnText.textContent = 'অপেক্ষা করুন...';
        elements.watchAdBtn.classList.add('disabled');
        elements.adStatus.textContent = `পরবর্তী বিজ্ঞাপন ${data.next_ad_available_in} সেকেন্ড পর`;
    }
}

// Start countdown timer
function startCountdown(seconds) {
    let timeLeft = seconds;
    
    // Clear existing timer
    if (adWatchTimer) {
        clearInterval(adWatchTimer);
    }
    
    adWatchTimer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(adWatchTimer);
            elements.nextAdTimer.textContent = 'এখনই!';
            elements.nextAdTimer.style.color = '#28a745';
            
            // Re-enable ad button
            elements.watchAdBtn.disabled = false;
            elements.btnText.textContent = 'বিজ্ঞাপন দেখুন';
            elements.adStatus.textContent = '';
        } else {
            elements.nextAdTimer.textContent = `${timeLeft}s`;
            elements.nextAdTimer.style.color = '#666';
            timeLeft--;
        }
    }, 1000);
}

// Watch ad function - now uses Monetag
async function watchAd() {
    try {
        if (!monetagManager) {
            throw new Error('বিজ্ঞাপন সিস্টেম প্রস্তুত নয়');
        }
        
        // Disable button immediately
        elements.watchAdBtn.disabled = true;
        elements.btnText.textContent = 'বিজ্ঞাপন লোড হচ্ছে...';
        
        // Show rewarded interstitial ad via Monetag
        await monetagManager.showRewardedInterstitial();
        
    } catch (error) {
        console.error('Error watching ad:', error);
        showError(error.message || 'বিজ্ঞাপন দেখতে সমস্যা হয়েছে');
        
        // Re-enable button on error
        elements.watchAdBtn.disabled = false;
        elements.btnText.textContent = 'বিজ্ঞাপন দেখুন';
    }
}

// Record ad view in backend (called when Monetag ad completes)
async function recordAdView() {
    try {
        const telegramId = user?.id || currentUser?.telegram_id || 123456789;
        
        const response = await fetch(`${API_BASE_URL}/users/${telegramId}/watch-ad`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ad_id: 'monetag_rewarded_ad'
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            
            // Show success message
            showSuccess(`অভিনন্দন! আপনি $${result.reward.toFixed(6)} পেয়েছেন!`);
            
            // Update UI
            elements.userBalance.textContent = `$${result.new_balance.toFixed(6)}`;
            elements.adsWatched.textContent = result.ads_watched.toString();
            elements.totalEarned.textContent = `$${result.total_earned.toFixed(6)}`;
            
            // Disable button and start countdown
            elements.watchAdBtn.disabled = true;
            elements.btnText.textContent = 'অপেক্ষা করুন...';
            startCountdown(30); // 30 seconds cooldown
            
            // Add to activity list
            addActivityItem('বিজ্ঞাপন দেখেছেন', `+$${result.reward.toFixed(6)} পেয়েছেন`);
            
            // Haptic feedback
            if (tg.HapticFeedback) {
                tg.HapticFeedback.notificationOccurred('success');
            }
            
        } else {
            const error = await response.json();
            throw new Error(error.error || 'Failed to record ad view');
        }
        
    } catch (error) {
        console.error('Error recording ad view:', error);
        showError('পুরস্কার প্রক্রিয়া করতে সমস্যা হয়েছে');
    }
}

// Add activity item to the list
function addActivityItem(action, details) {
    // Remove placeholder if exists
    const placeholder = elements.activityList.querySelector('.placeholder');
    if (placeholder) {
        placeholder.remove();
    }
    
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item fade-in';
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('bn-BD', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    activityItem.innerHTML = `
        <div class="activity-icon">
            <i class="fas fa-eye"></i>
        </div>
        <div class="activity-content">
            <p>${action}</p>
            <small>${details} - ${timeString}</small>
        </div>
    `;
    
    // Add to top of list
    elements.activityList.insertBefore(activityItem, elements.activityList.firstChild);
    
    // Keep only last 5 items
    const items = elements.activityList.querySelectorAll('.activity-item:not(.placeholder)');
    if (items.length > 5) {
        items[items.length - 1].remove();
    }
}

// Setup event listeners
function setupEventListeners() {
    elements.watchAdBtn.addEventListener('click', watchAd);
    elements.refreshBtn.addEventListener('click', loadUserData);
    elements.helpBtn.addEventListener('click', showHelp);
    
    // Refresh data every 30 seconds
    setInterval(loadUserData, 30000);
}

// Show loading overlay
function showLoading() {
    elements.loadingOverlay.style.display = 'flex';
}

// Hide loading overlay
function hideLoading() {
    elements.loadingOverlay.style.display = 'none';
}

// Show success message
function showSuccess(message) {
    elements.adStatus.innerHTML = `<div class="success">${message}</div>`;
    setTimeout(() => {
        elements.adStatus.innerHTML = '';
    }, 5000);
}

// Show error message
function showError(message) {
    elements.adStatus.innerHTML = `<div class="error">${message}</div>`;
    setTimeout(() => {
        elements.adStatus.innerHTML = '';
    }, 5000);
}

// Show help information
function showHelp() {
    const helpMessage = `
🎯 কীভাবে ব্যবহার করবেন:

1. "বিজ্ঞাপন দেখুন" বাটনে ক্লিক করুন
2. বিজ্ঞাপন সম্পূর্ণ দেখুন (১৫ সেকেন্ড)
3. প্রতি বিজ্ঞাপনের জন্য $0.001 পান
4. পরবর্তী বিজ্ঞাপন দেখতে ৩০ সেকেন্ড অপেক্ষা করুন

💡 টিপস:
• নিয়মিত অ্যাপ ব্যবহার করুন
• বিজ্ঞাপন সম্পূর্ণ দেখুন
• আপনার আয় ট্র্যাক করুন

🔧 Monetag Integration:
• এই অ্যাপ Monetag বিজ্ঞাপন নেটওয়ার্ক ব্যবহার করে
• বাস্তব ব্যবহারের জন্য Monetag অ্যাকাউন্ট প্রয়োজন
    `;
    
    if (tg.showAlert) {
        tg.showAlert(helpMessage);
    } else {
        alert(helpMessage);
    }
}

// Handle app visibility changes
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        // App became visible, refresh data
        loadUserData();
    }
});

// Handle Telegram Web App events
tg.onEvent('viewportChanged', function() {
    console.log('Viewport changed');
});

tg.onEvent('themeChanged', function() {
    console.log('Theme changed');
    document.body.style.backgroundColor = tg.backgroundColor || '#ffffff';
});

// Export functions for testing
window.AdEarnApp = {
    loadUserData,
    watchAd,
    showHelp,
    monetagManager
};

