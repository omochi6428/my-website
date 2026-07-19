// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            alert('Thank you, ' + name + '! Your message has been sent successfully.');
            contactForm.reset();
        } else {
            alert('Please fill out all fields.');
        }
    });
}

// IT Trivia Quiz Functionality
const triviaBtn = document.getElementById('btn-trivia');
if (triviaBtn) {
    triviaBtn.addEventListener('click', function() {
        const selectedOption = document.querySelector('input[name="trivia"]:checked');
        const resultBox = document.getElementById('trivia-result');
        
        if (!selectedOption) {
            resultBox.style.display = 'block';
            resultBox.style.color = '#ff0000';
            resultBox.innerHTML = '<strong>Please select an answer!</strong>';
            return;
        }
        
        resultBox.style.display = 'block';
        if (selectedOption.value === 'B') {
            resultBox.style.color = '#008800';
            resultBox.innerHTML = '<strong>Correct! 🎉</strong><br>ENIAC was the first programmable, electronic, general-purpose digital computer, built during World War II.';
        } else {
            resultBox.style.color = '#ff0000';
            resultBox.innerHTML = '<strong>Incorrect... ❌</strong><br>Try again! Hint: It stands for Electronic Numerical Integrator and Computer.';
        }
    });
}