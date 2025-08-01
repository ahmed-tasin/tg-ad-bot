// Monetag Ad Integration for Telegram Mini App
class MonetagAdManager {
    constructor(config = {}) {
        this.config = {
            // Replace with your actual Monetag zone IDs
            rewardedInterstitialZoneId: config.rewardedInterstitialZoneId || 'YOUR_ZONE_ID_HERE',
            rewardedPopupZoneId: config.rewardedPopupZoneId || 'YOUR_POPUP_ZONE_ID_HERE',
            
            // Ad configuration
            adTimeout: config.adTimeout || 30000, // 30 seconds timeout
            retryAttempts: config.retryAttempts || 3,
            
            // Callbacks
            onAdLoaded: config.onAdLoaded || (() => {}),
            onAdShown: config.onAdShown || (() => {}),
            onAdCompleted: config.onAdCompleted || (() => {}),
            onAdFailed: config.onAdFailed || (() => {}),
            onAdClosed: config.onAdClosed || (() => {})
        };
        
        this.isAdLoading = false;
        this.isAdShowing = false;
        this.currentAdType = null;
        this.retryCount = 0;
        
        this.initializeMonetag();
    }
    
    // Initialize Monetag SDK
    initializeMonetag() {
        try {
            // Load Monetag script if not already loaded
            if (!window.monetag) {
                this.loadMonetagScript();
            } else {
                this.setupMonetagEvents();
            }
        } catch (error) {
            console.error('Error initializing Monetag:', error);
            this.config.onAdFailed('initialization_failed', error.message);
        }
    }
    
    // Load Monetag script dynamically
    loadMonetagScript() {
        const script = document.createElement('script');
        script.src = 'https://alwingulla.com/88/tag.min.js';
        script.async = true;
        script.onload = () => {
            console.log('Monetag script loaded successfully');
            this.setupMonetagEvents();
        };
        script.onerror = () => {
            console.error('Failed to load Monetag script');
            this.config.onAdFailed('script_load_failed', 'Could not load Monetag SDK');
        };
        document.head.appendChild(script);
    }
    
    // Setup Monetag event listeners
    setupMonetagEvents() {
        try {
            // Note: Actual Monetag event setup would depend on their SDK documentation
            // This is a placeholder implementation
            console.log('Monetag events setup completed');
        } catch (error) {
            console.error('Error setting up Monetag events:', error);
        }
    }
    
    // Show rewarded interstitial ad
    async showRewardedInterstitial() {
        if (this.isAdLoading || this.isAdShowing) {
            throw new Error('Ad is already loading or showing');
        }
        
        try {
            this.isAdLoading = true;
            this.currentAdType = 'rewarded_interstitial';
            
            console.log('Loading rewarded interstitial ad...');
            this.config.onAdLoaded('rewarded_interstitial');
            
            // Simulate ad loading and showing
            // In real implementation, this would use Monetag's actual API
            await this.simulateAdExperience();
            
            return true;
        } catch (error) {
            console.error('Error showing rewarded interstitial:', error);
            this.config.onAdFailed('show_failed', error.message);
            throw error;
        } finally {
            this.isAdLoading = false;
            this.isAdShowing = false;
            this.currentAdType = null;
        }
    }
    
    // Show rewarded popup ad
    async showRewardedPopup() {
        if (this.isAdLoading || this.isAdShowing) {
            throw new Error('Ad is already loading or showing');
        }
        
        try {
            this.isAdLoading = true;
            this.currentAdType = 'rewarded_popup';
            
            console.log('Loading rewarded popup ad...');
            this.config.onAdLoaded('rewarded_popup');
            
            // Simulate ad loading and showing
            await this.simulateAdExperience();
            
            return true;
        } catch (error) {
            console.error('Error showing rewarded popup:', error);
            this.config.onAdFailed('show_failed', error.message);
            throw error;
        } finally {
            this.isAdLoading = false;
            this.isAdShowing = false;
            this.currentAdType = null;
        }
    }
    
    // Simulate ad experience (replace with actual Monetag implementation)
    async simulateAdExperience() {
        return new Promise((resolve, reject) => {
            // Simulate ad loading time
            setTimeout(() => {
                this.isAdLoading = false;
                this.isAdShowing = true;
                
                console.log(`Showing ${this.currentAdType} ad...`);
                this.config.onAdShown(this.currentAdType);
                
                // Create mock ad overlay
                this.createMockAdOverlay();
                
                // Simulate ad duration (15 seconds)
                setTimeout(() => {
                    this.removeMockAdOverlay();
                    this.isAdShowing = false;
                    
                    console.log(`${this.currentAdType} ad completed`);
                    this.config.onAdCompleted(this.currentAdType);
                    resolve();
                }, 15000); // 15 second ad
                
            }, 2000); // 2 second loading time
        });
    }
    
    // Create mock ad overlay for demonstration
    createMockAdOverlay() {
        const overlay = document.createElement('div');
        overlay.id = 'monetag-ad-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10000;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: white;
            font-family: Arial, sans-serif;
        `;
        
        overlay.innerHTML = `
            <div style="text-align: center; max-width: 300px; padding: 20px;">
                <div style="width: 60px; height: 60px; border: 3px solid #667eea; border-top: 3px solid transparent; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 20px;"></div>
                <h2 style="margin-bottom: 10px;">বিজ্ঞাপন চলছে...</h2>
                <p style="margin-bottom: 20px; opacity: 0.8;">অনুগ্রহ করে সম্পূর্ণ বিজ্ঞাপন দেখুন</p>
                <div id="ad-countdown" style="font-size: 24px; font-weight: bold; color: #667eea;">15</div>
                <p style="margin-top: 10px; font-size: 12px; opacity: 0.6;">পুরস্কার পেতে বিজ্ঞাপন শেষ হওয়া পর্যন্ত অপেক্ষা করুন</p>
            </div>
        `;
        
        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(overlay);
        
        // Start countdown
        this.startAdCountdown();
    }
    
    // Start ad countdown timer
    startAdCountdown() {
        let timeLeft = 15;
        const countdownElement = document.getElementById('ad-countdown');
        
        const countdown = setInterval(() => {
            timeLeft--;
            if (countdownElement) {
                countdownElement.textContent = timeLeft;
                
                if (timeLeft <= 5) {
                    countdownElement.style.color = '#28a745';
                }
            }
            
            if (timeLeft <= 0) {
                clearInterval(countdown);
            }
        }, 1000);
    }
    
    // Remove mock ad overlay
    removeMockAdOverlay() {
        const overlay = document.getElementById('monetag-ad-overlay');
        if (overlay) {
            overlay.remove();
        }
    }
    
    // Check if ads are available
    isAdAvailable() {
        // In real implementation, this would check Monetag's ad availability
        return true;
    }
    
    // Get ad network status
    getStatus() {
        return {
            isInitialized: !!window.monetag,
            isAdLoading: this.isAdLoading,
            isAdShowing: this.isAdShowing,
            currentAdType: this.currentAdType,
            retryCount: this.retryCount
        };
    }
    
    // Destroy ad manager
    destroy() {
        this.removeMockAdOverlay();
        this.isAdLoading = false;
        this.isAdShowing = false;
        this.currentAdType = null;
        this.retryCount = 0;
    }
}

// Export for use in main app
window.MonetagAdManager = MonetagAdManager;

// Example usage and configuration for Telegram Mini Apps
window.createMonetagManager = function(callbacks = {}) {
    return new MonetagAdManager({
        // Replace with your actual Monetag zone IDs from your account
        rewardedInterstitialZoneId: 'YOUR_REWARDED_INTERSTITIAL_ZONE_ID',
        rewardedPopupZoneId: 'YOUR_REWARDED_POPUP_ZONE_ID',
        
        // Callbacks
        onAdLoaded: callbacks.onAdLoaded || function(adType) {
            console.log(`Ad loaded: ${adType}`);
        },
        
        onAdShown: callbacks.onAdShown || function(adType) {
            console.log(`Ad shown: ${adType}`);
        },
        
        onAdCompleted: callbacks.onAdCompleted || function(adType) {
            console.log(`Ad completed: ${adType}`);
            // This is where you would call your backend to record the ad view
        },
        
        onAdFailed: callbacks.onAdFailed || function(errorType, errorMessage) {
            console.error(`Ad failed: ${errorType} - ${errorMessage}`);
        },
        
        onAdClosed: callbacks.onAdClosed || function(adType) {
            console.log(`Ad closed: ${adType}`);
        }
    });
};

