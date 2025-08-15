// WhatsApp Popup Functionality
document.addEventListener('DOMContentLoaded', function() {
    const whatsappFloat = document.getElementById('whatsapp-float');
    const whatsappPopup = document.getElementById('whatsapp-popup');
    const closePopup = document.getElementById('close-whatsapp-popup');
    
    // Show popup when float button is clicked
    whatsappFloat.addEventListener('click', function(e) {
        e.preventDefault();
        whatsappPopup.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
    
    // Close popup when close button is clicked
    closePopup.addEventListener('click', function() {
        whatsappPopup.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    });
    
    // Close popup when clicking outside
    whatsappPopup.addEventListener('click', function(e) {
        if (e.target === whatsappPopup) {
            whatsappPopup.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }
    });
    
    // Close popup with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && whatsappPopup.classList.contains('active')) {
            whatsappPopup.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }
    });
    
    // Auto-show popup after 30 seconds (DISABLED)
    // Uncomment the code below to re-enable auto-show
    /*
    setTimeout(function() {
        if (!whatsappPopup.classList.contains('active')) {
            whatsappPopup.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }, 30000); // 30 seconds
    */
}); 