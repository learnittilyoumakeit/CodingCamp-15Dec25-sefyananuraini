// Update current time
function updateCurrentTime() {
    const now = new Date();
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        timeZoneName: 'short'
    };
    const timeString = now.toLocaleString('en-US', options);
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

// Update welcome message with user's name
function updateWelcomeMessage() {
    const welcomeElement = document.getElementById('welcome-message');
    if (welcomeElement) {
        const userName = prompt("Please enter your name:");
        if (userName && userName.trim() !== '') {
            welcomeElement.textContent = `Hi, ${userName.trim()}! Welcome to The Website.`;
        } else {
            welcomeElement.textContent = `Hi, Guest! Welcome to The Website.`;
        }
    }
}

// Form validation
function validateForm(formData) {
    const errors = [];
    
    // Validate name
    if (!formData.nama || formData.nama.trim() === '') {
        errors.push('Name is required');
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
        errors.push('Valid email is required');
    }
    
    // Validate phone number
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!formData.phone || !phoneRegex.test(formData.phone)) {
        errors.push('Valid phone number is required');
    }
    
    // Validate birth date
    if (!formData.tanggalLahir) {
        errors.push('Birth date is required');
    }
    
    // Validate gender
    if (!formData.jenisKelamin) {
        errors.push('Gender is required');
    }
    
    // Validate message
    if (!formData.pesan || formData.pesan.trim() === '') {
        errors.push('Message is required');
    }
    
    return errors;
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = {
        nama: form.nama.value,
        email: form.email.value,
        phone: form.phone.value,
        tanggalLahir: form.tanggalLahir.value,
        jenisKelamin: form.querySelector('input[name="jenisKelamin"]:checked')?.value || '',
        pesan: form.pesan.value
    };
    
    // Validate form
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
        alert('Please fix the following errors:\n\n' + errors.join('\n'));
        return;
    }
    
    // Update output display
    document.getElementById('outputNama').textContent = formData.nama;
    document.getElementById('outputEmail').textContent = formData.email;
    document.getElementById('outputPhone').textContent = formData.phone;
    document.getElementById('outputTanggalLahir').textContent = formData.tanggalLahir;
    document.getElementById('outputJenisKelamin').textContent = formData.jenisKelamin;
    document.getElementById('outputPesan').textContent = formData.pesan;
    
    // Show success message
    alert('Form submitted successfully!');
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Update current time
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
    
    // Update welcome message on home page
    if (document.getElementById('welcome-message')) {
        updateWelcomeMessage();
    }
    
    // Add form submit handler
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', handleFormSubmit);
    }
});