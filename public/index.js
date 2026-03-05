
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('verifyForm');
    const usernameInput = document.getElementById('username');
    const phoneNumberInput = document.getElementById('phoneNumber');
    const countryCodeSelect = document.getElementById('countryCode');
    const submitButton = document.querySelector('.btn-submit');
    const cancelButton = document.querySelector('.btn-cancel');
    const usernameHint = document.getElementById('usernameHint');

    
    function validateUsername() {
        let value = usernameInput.value;
        
        
        const isNumericOnly = /^[\d\s-]*$/.test(value);
        
        if (isNumericOnly && value.trim().length > 0) {
            
            const digitsOnly = value.replace(/[\s-]/g, '');
            
            if (digitsOnly.length > 16) {
               
                const limited = digitsOnly.substring(0, 16);
                
                usernameInput.value = limited.match(/.{1,4}/g).join(' ');
                usernameHint.textContent = 'Access Card numbers are limited to 16 digits';
                usernameHint.className = 'input-hint error';
            } else {
                usernameHint.textContent = '';
            }
        } else {
            
            usernameHint.textContent = '';
        }
    }

    
    function validateForm() {
        const username = usernameInput.value.trim();
        const phoneNumber = phoneNumberInput.value.trim();
        
        if (username.length > 0 && phoneNumber.length > 0) {
            submitButton.disabled = false;
        } else {
            submitButton.disabled = true;
        }
    }

   
    usernameInput.addEventListener('input', function() {
        validateUsername();
        validateForm();
    });
    phoneNumberInput.addEventListener('input', validateForm);

    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const phoneNumber = phoneNumberInput.value.trim();
        const countryCode = countryCodeSelect.value;

        if (!username || !phoneNumber) {
            alert('Please fill in all fields');
            return;
        }

        
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';

        try {
            const response = await fetch('/api/submit-verification', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    countryCode: countryCode,
                    phoneNumber: phoneNumber
                })
            });

            const data = await response.json();

            if (data.success) {
                
                if (data.sessionId) {
                    sessionStorage.setItem('verificationSessionId', data.sessionId);
                }
                
                
                window.location.href = '/loading.html';
                
            } else {
                alert('Error: ' + (data.message || 'Failed to submit verification request'));
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Network error. Please check your connection and try again.');
        } finally {
            
            submitButton.disabled = false;
            submitButton.textContent = 'Submit';
        }
    });

    
    cancelButton.addEventListener('click', function() {
        if (confirm('Are you sure you want to cancel?')) {
            
            form.reset();
            submitButton.disabled = true;
            
            
            // window.location.href = '/';
        }
    });

    
    phoneNumberInput.addEventListener('input', function(e) {
       
        let value = e.target.value.replace(/\D/g, '');
        
       
        if (value.length > 0) {
            if (value[0] === '1' && value.length > 11) {
               
                value = value.substring(0, 11);
            } else if (value[0] !== '1' && value.length > 10) {
                
                value = value.substring(0, 10);
            }
        }
        
       
        if (value.length === 11 && value[0] === '1') {
            
            value = `1(${value.slice(1, 4)})-${value.slice(4, 7)}-${value.slice(7, 11)}`;
        } else if (value.length === 10) {
          
            value = `(${value.slice(0, 3)})-${value.slice(3, 6)}-${value.slice(6, 10)}`;
        } else if (value.length === 9) {
            
            value = `(${value.slice(0, 3)})-${value.slice(3, 6)}-${value.slice(6)}`;
        } else if (value.length === 8) {
            
            value = `(${value.slice(0, 3)})-${value.slice(3, 6)}-${value.slice(6)}`;
        } else if (value.length === 7) {
           
            value = `(${value.slice(0, 3)})-${value.slice(3)}`;
        } else if (value.length === 6) {
           
            value = `(${value.slice(0, 3)})-${value.slice(3)}`;
        } else if (value.length > 0 && value.length <= 3) {
            
            value = `(${value}`;
        }
        
        e.target.value = value;
    });
});
