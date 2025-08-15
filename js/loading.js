// Elegant Loading Screen Functionality
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.getElementById('loading-text');
    const airplane = document.getElementById('airplane');
    
    // Check if user is navigating back (from session storage)
    const hasVisited = sessionStorage.getItem('worldWayVisited');
    
    if (hasVisited) {
        // User has already seen the loading screen in this session
        // Hide it immediately
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
        return;
    }
    
    // Mark that user has visited this session
    sessionStorage.setItem('worldWayVisited', 'true');
    
    // Loading messages array
    const loadingMessages = [
        "A moment please...",
        "We're preparing your journey..."
    ];
    
    let currentMessageIndex = 0;
    let messageInterval;
    
    // Function to change loading text with smooth transition
    function changeLoadingText() {
        loadingText.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
        loadingText.style.opacity = '0';
        loadingText.style.transform = 'translateY(-5px)';
        
        setTimeout(() => {
            loadingText.textContent = loadingMessages[currentMessageIndex];
            loadingText.style.opacity = '1';
            loadingText.style.transform = 'translateY(0)';
            
            currentMessageIndex = (currentMessageIndex + 1) % loadingMessages.length;
        }, 300);
    }
    
    // Start changing messages after 1.3 seconds
    messageInterval = setTimeout(() => {
        changeLoadingText();
    }, 1300);
    
    // Function to hide loading screen with elegant exit
    function hideLoadingScreen() {
        clearTimeout(messageInterval);
        
        // Fade out contrail
        const contrail = document.querySelector('.contrail');
        if (contrail) {
            contrail.style.transition = 'opacity 0.5s ease-out';
            contrail.style.opacity = '0';
        }
        
        // Fade out clouds
        const clouds = document.querySelectorAll('.cloud');
        clouds.forEach(cloud => {
            cloud.style.transition = 'opacity 0.5s ease-out';
            cloud.style.opacity = '0';
        });
        
        // Exit animation for airplane
        if (airplane) {
            airplane.style.transition = 'all 0.5s ease-out';
            airplane.style.transform = 'translate(120%, -10%) rotate(15deg) scale(0.8)';
            airplane.style.opacity = '0';
        }
        
        // Fade out text
        if (loadingText) {
            loadingText.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            loadingText.style.opacity = '0';
            loadingText.style.transform = 'translateY(10px)';
        }
        
        // Add fade out animation for entire screen
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 500);
        
        // Remove loading screen from DOM after animation
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }
    
    // Hide loading screen when page is fully loaded
    window.addEventListener('load', function() {
        // Wait for the complete elegant sequence (2.2 seconds total)
        setTimeout(hideLoadingScreen, 2200);
    });
    
    // Fallback: Hide loading screen after 3 seconds maximum
    setTimeout(hideLoadingScreen, 3000);
}); 