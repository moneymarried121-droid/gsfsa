document.addEventListener('DOMContentLoaded', () => {
    const codeForm = document.getElementById('codeForm');
    const verificationCodeInput = document.getElementById('verificationCode');
    const submitBtn = document.querySelector('.btn-submit');
    const cancelBtn = document.querySelector('.btn-cancel');
    const codeHint = document.getElementById('codeHint');

    
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session');

    if (!sessionId) {
        codeHint.textContent = 'Invalid session. Please start over.';
        codeHint.classList.add('error');
        submitBtn.disabled = true;
        return;
    }

    
    verificationCodeInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); 
        e.target.value = value;

        if (value.length === 6) {
            submitBtn.disabled = false;
            codeHint.textContent = '';
            codeHint.classList.remove('error');
        } else {
            submitBtn.disabled = true;
            codeHint.textContent = '';
        }
    });

    
    codeForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const verificationCode = verificationCodeInput.value;

        if (verificationCode.length !== 6) {
            codeHint.textContent = 'Please enter a 6-digit code';
            codeHint.classList.add('error');
            return;
        }

        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Verifying...';

        try {
            const response = await fetch('/api/verify-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    sessionId: sessionId,
                    code: verificationCode
                }),
            });

            const data = await response.json();

            if (data.success) {
                codeHint.textContent = '✓ Code verified successfully!';
                codeHint.classList.remove('error');
                codeHint.classList.add('success');
               
                sessionStorage.setItem('verificationSessionId', sessionId);
                
                setTimeout(() => {
                    window.location.href = '/loading.html';
                }, 1500);
            } else {
                codeHint.textContent = data.message || 'Invalid verification code';
                codeHint.classList.add('error');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Verify Code';
            }
        } catch (error) {
            console.error('Error verifying code:', error);
            codeHint.textContent = 'An error occurred. Please try again.';
            codeHint.classList.add('error');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Verify Code';
        }
    });

   
    cancelBtn.addEventListener('click', () => {
        window.location.href = '/';
    });

    
    verificationCodeInput.focus();
});
