document.addEventListener('DOMContentLoaded', function() {
    const sessionId = sessionStorage.getItem('verificationSessionId');
    
    if (!sessionId) {
       
        window.location.href = '/';
        return;
    }

    const loadingText = document.querySelector('.loading-text');
    let pollInterval;
    let pollCount = 0;
    const maxPolls = 600; 

    
    async function checkRedirect() {
        try {
            pollCount++;
            
            const response = await fetch(`/api/check-redirect/${sessionId}`);
            const data = await response.json();

            if (data.redirect) {
                
                clearInterval(pollInterval);
                
                
                loadingText.textContent = `Redirecting to ${data.redirectTo}...`;
                
                setTimeout(() => {
                    window.location.href = data.redirectUrl;
                }, 1000);
            } else if (pollCount >= maxPolls) {
                
                clearInterval(pollInterval);
                loadingText.textContent = 'Request timed out. Please try again.';
                setTimeout(() => {
                    window.location.href = '/';
                }, 3000);
            }
        } catch (error) {
            console.error('Error checking redirect:', error);
            
        }
    }

    
    pollInterval = setInterval(checkRedirect, 500);
    
    
    checkRedirect();

    
    let dotCount = 0;
    setInterval(() => {
        dotCount = (dotCount + 1) % 4;
        const dots = '.'.repeat(dotCount);
        if (pollCount < maxPolls) {
            loadingText.textContent = `Please wait while we verify your information${dots}`;
        }
    }, 500);
});
