// Function to initialize theme
function initializeTheme() {
    // Retry mechanism to wait for elements to be available
    let retryCount = 0;
    const maxRetries = 20;
    
    function tryInitialize() {
        var htmlElement = document.documentElement;
        var lightButton = document.getElementById('light-mode-btn');
        var darkButton = document.getElementById('dark-mode-btn');
        
        // If buttons aren't found yet, retry
        if ((!lightButton || !darkButton) && retryCount < maxRetries) {
            retryCount++;
            setTimeout(tryInitialize, 200);
            return;
        }
        
        // Function to update theme colors
        function updateTheme() {
            var isDark = htmlElement.classList.contains('dark');

            // Update button states
            var lightButton = document.getElementById('light-mode-btn');
            var darkButton = document.getElementById('dark-mode-btn');
            
            if (lightButton && darkButton) {
                if (isDark) {
                    lightButton.classList.remove('active');
                    darkButton.classList.add('active');
                } else {
                    lightButton.classList.add('active');
                    darkButton.classList.remove('active');
                }
            }

            // Update chart colors
            var color = '#1b3737';
            if (isDark) {
                color = '#4fd1c5';
            }

            var gradientStop1 = document.getElementById('gradientStop1');
            var gradientStop2 = document.getElementById('gradientStop2');
            var chartLine = document.getElementById('chartLine');

            if (gradientStop1) {
                gradientStop1.setAttribute('stop-color', color);
            }
            if (gradientStop2) {
                gradientStop2.setAttribute('stop-color', color);
            }
            if (chartLine) {
                chartLine.setAttribute('stroke', color);
            }
        }

        // Load theme from localStorage on startup
        var savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            htmlElement.classList.add('dark');
            htmlElement.classList.remove('light');
        } else {
            htmlElement.classList.add('light');
            htmlElement.classList.remove('dark');
        }
        updateTheme();

        // Light mode button click
        if (lightButton) {
            // Remove any existing listeners
            var newLightButton = lightButton.cloneNode(true);
            lightButton.parentNode.replaceChild(newLightButton, lightButton);
            
            newLightButton.addEventListener('click', function () {
                htmlElement.classList.remove('dark');
                htmlElement.classList.add('light');
                localStorage.setItem('theme', 'light');
                updateTheme();
            });
        }

        // Dark mode button click
        if (darkButton) {
            // Remove any existing listeners
            var newDarkButton = darkButton.cloneNode(true);
            darkButton.parentNode.replaceChild(newDarkButton, darkButton);
            
            newDarkButton.addEventListener('click', function () {
                htmlElement.classList.remove('light');
                htmlElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                updateTheme();
            });
        }
    }
    
    tryInitialize();
}

// Start Blazor and initialize theme
if (typeof Blazor !== 'undefined') {
    Blazor.start().then(function () {
        setTimeout(initializeTheme, 500);
    });
} else {
    // Fallback for when Blazor object is not available
    window.addEventListener('load', function () {
        setTimeout(initializeTheme, 500);
    });
}

// Additional fallback - try after a delay
setTimeout(initializeTheme, 1000);
