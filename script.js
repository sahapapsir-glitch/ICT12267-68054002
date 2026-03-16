function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 200;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

function toggleMenu() {
    const menu = document.getElementById('menu');
    menu.classList.toggle('active');
}

// Movie data
const moviesData = {
    'Avengers: Endgame': {
        image: 'img/movie1.jpg',
        director: 'รัสโซ พี่น้อง',
        actors: 'โรเบิร์ต ดาวนีย์ จูเนียร์, คริส อีแวนส์, สการ์เล็ต โจแฮนสัน',
        synopsis: 'หลังจากเหตุการณ์ใน Infinity War ที่ธานอสทำลายจักรวาลไปครึ่งหนึ่ง ฮีโร่ที่เหลือรอดต้องรวมตัวกันอีกครั้งเพื่อทำศึกสุดท้ายต่อสู้กับธานอสและกองทัพของเขา พวกเขาต้องหาทางเอาชนะธานอสและนำความหวังกลับคืนสู่จักรวาล นี่คือการจบท้ายของยุค Infinity Saga ที่คาดเดาไม่ได้และน่าตื่นเต้นที่สุดในประวัติศาสตร์ MCU'
    },
    'Spider-Man: No Way Home': {
        image: 'img/movie2.jpg',
        director: 'จอน วัตต์ส',
        actors: 'ทอม ฮอลแลนด์, เซนเดยา, เบเนดิกต์ คัมเบอร์แบตช์',
        synopsis: 'หลังจากเหตุการณ์ใน Far From Home ที่ตัวตนของสไปเดอร์แมนถูกเปิดเผย ปีเตอร์ ปาร์เกอร์ต้องเผชิญกับปัญหาใหญ่ที่ส่งผลกระทบต่อคนที่เขารัก เขาขอความช่วยเหลือจากดอกเตอร์สเตรนจ์เพื่อทำให้ทุกคนลืมเรื่องนี้ไป แต่คาถาผิดพลาดทำให้ศัตรูจากจักรวาลอื่นๆ มาปรากฏตัวในโลกของเขา'
    },
    'Black Panther': {
        image: 'img/movie3.jpg',
        director: 'ไรอัน คูเกอร์',
        actors: 'แชดวิก โบสแมน, ลูปิตา นยองโก, ไมเคิล บี. จอร์แดน',
        synopsis: 'หลังจากการเสียชีวิตของพ่อ ท\'ชัลลากลับสู่วาคันดาเพื่อขึ้นครองบัลลังก์เป็นกษัตริย์คนใหม่ แต่เขาต้องเผชิญกับความท้าทายจากคิลมองเกอร์ผู้ที่มีอดีตที่ซับซ้อนกับวาคันดา ทั้งสองต้องต่อสู้กันเพื่ออนาคตของชาติและหลักการของแบล็คแพนเธอร์'
    }
};

// Show modal with movie details
function showModal(movieTitle) {
    const modal = document.getElementById('movieModal');
    const movie = moviesData[movieTitle];
    
    if (movie) {
        document.getElementById('modalTitle').textContent = movieTitle;
        document.getElementById('modalImage').src = movie.image;
        document.getElementById('modalDirector').textContent = movie.director;
        document.getElementById('modalActors').textContent = movie.actors;
        document.getElementById('modalSynopsis').textContent = movie.synopsis;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('movieModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('movieModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Add click event listeners to detail buttons
document.addEventListener('DOMContentLoaded', function() {
    const detailButtons = document.querySelectorAll('.detail-btn');
    detailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.card');
            const movieTitle = card.querySelector('h3').textContent;
            showModal(movieTitle);
        });
    });

    // Add smooth scrolling to contact link
    const contactTextLinks = document.querySelectorAll('a');
    contactTextLinks.forEach(link => {
        if (link.textContent.trim() === 'ติดต่อเรา') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                smoothScrollTo('contactForm');
            });
        }
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!fullName || !email || !message) {
                showMessage('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('กรุณากรอกอีเมลให้ถูกต้อง', 'error');
                return;
            }
            
            // Simulate form submission (in real app, this would send to server)
            showMessage('ขอบคุณที่ติดต่อเรา! เราจะตอบกลับโดยเร็วที่สุด', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }
});

// Function to show success or error messages
function showMessage(text, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message element
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = text;
    messageDiv.style.display = 'block';
    
    // Insert message before the form
    const contactForm = document.getElementById('contactForm');
    contactForm.parentNode.insertBefore(messageDiv, contactForm);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}   