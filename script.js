// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Professional PDF Resume Download Function
function downloadResume() {
    // Create a new window for the resume
    const resumeWindow = window.open('', '_blank');
    
    // Write the styled resume HTML
    resumeWindow.document.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Mahadevprasad G - Professional Resume</title>
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Poppins', sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 40px 20px;
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .resume-card {
                    max-width: 900px;
                    width: 100%;
                    margin: 0 auto;
                    background: white;
                    border-radius: 30px;
                    box-shadow: 0 30px 60px rgba(0,0,0,0.3);
                    overflow: hidden;
                    animation: slideIn 0.6s ease;
                }
                
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .resume-header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 40px;
                    color: white;
                    text-align: center;
                }
                
                .resume-header h1 {
                    font-size: 42px;
                    margin-bottom: 10px;
                    font-weight: 700;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
                }
                
                .resume-header .title {
                    font-size: 18px;
                    opacity: 0.95;
                    margin-bottom: 25px;
                }
                
                .header-contact {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 25px;
                    font-size: 14px;
                }
                
                .header-contact span {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                
                .header-contact i {
                    font-size: 16px;
                }
                
                .resume-body {
                    padding: 40px;
                }
                
                .section {
                    margin-bottom: 30px;
                }
                
                .section-title {
                    font-size: 20px;
                    font-weight: 600;
                    color: #333;
                    margin-bottom: 15px;
                    padding-bottom: 8px;
                    border-bottom: 3px solid #667eea;
                    display: inline-block;
                }
                
                .objective-text {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 15px;
                    color: #555;
                    line-height: 1.8;
                    font-style: italic;
                    border-left: 4px solid #667eea;
                }
                
                .education-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    padding: 15px;
                    background: #f8f9fa;
                    border-radius: 12px;
                    margin-bottom: 15px;
                }
                
                .edu-left h3 {
                    font-size: 18px;
                    color: #333;
                    margin-bottom: 5px;
                }
                
                .edu-left p {
                    color: #667eea;
                    font-weight: 500;
                }
                
                .edu-right {
                    text-align: right;
                }
                
                .edu-right .date {
                    color: #666;
                    font-size: 14px;
                }
                
                .edu-right .badge {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 12px;
                    margin-top: 5px;
                    display: inline-block;
                }
                
                .skills-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                }
                
                .skill-category {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 15px;
                }
                
                .skill-category h4 {
                    color: #667eea;
                    margin-bottom: 15px;
                    font-size: 16px;
                }
                
                .skill-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }
                
                .skill-tag {
                    background: white;
                    padding: 6px 15px;
                    border-radius: 25px;
                    font-size: 13px;
                    color: #555;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
                    border: 1px solid #e0e0e0;
                }
                
                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                }
                
                .project-card {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 15px;
                    transition: transform 0.3s ease;
                }
                
                .project-card:hover {
                    transform: translateY(-5px);
                }
                
                .project-card h4 {
                    color: #333;
                    margin-bottom: 10px;
                    font-size: 16px;
                }
                
                .project-card p {
                    color: #666;
                    font-size: 13px;
                    line-height: 1.6;
                }
                
                .achievement-list {
                    display: grid;
                    gap: 12px;
                }
                
                .achievement-item {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 12px;
                }
                
                .achievement-item i {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 18px;
                }
                
                .achievement-item p {
                    color: #555;
                }
                
                .activity-box {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 15px;
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                
                .activity-box i {
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 24px;
                }
                
                .activity-box p {
                    color: #555;
                    font-size: 15px;
                }
                
                .resume-footer {
                    background: #f0f0f0;
                    padding: 20px;
                    text-align: center;
                    color: #666;
                    font-size: 13px;
                }
                
                .print-button {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 50px;
                    font-size: 16px;
                    font-weight: 500;
                    cursor: pointer;
                    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    z-index: 1000;
                }
                
                .print-button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 30px rgba(102, 126, 234, 0.4);
                }
                
                @media print {
                    body {
                        background: white;
                        padding: 0;
                    }
                    
                    .print-button {
                        display: none;
                    }
                    
                    .resume-card {
                        box-shadow: none;
                    }
                    
                    .resume-header {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                }
                
                @media (max-width: 768px) {
                    .resume-header h1 {
                        font-size: 32px;
                    }
                    
                    .header-contact {
                        flex-direction: column;
                        gap: 10px;
                    }
                    
                    .education-item {
                        flex-direction: column;
                        text-align: left;
                        gap: 10px;
                    }
                    
                    .edu-right {
                        text-align: left;
                    }
                    
                    .activity-box {
                        flex-direction: column;
                        text-align: center;
                    }
                }
            </style>
        </head>
        <body>
            <button class="print-button" onclick="window.print()">
                <i class="fas fa-download"></i> Download as PDF
            </button>
            
            <div class="resume-card">
                <div class="resume-header">
                    <h1>MAHADEVPRASAD G</h1>
                    <div class="title">Computer Science & Business Systems Student</div>
                    <div class="header-contact">
                        <span><i class="fas fa-phone"></i> +91 7795261731</span>
                        <span><i class="fas fa-envelope"></i> mahadev130104@gmail.com</span>
                        <span><i class="fas fa-map-marker-alt"></i> Mysore, India</span>
                        <span><i class="fab fa-linkedin"></i> /in/mahadev-prasad-g</span>
                        <span><i class="fab fa-github"></i> /MahadevPrasad130104</span>
                    </div>
                </div>
                
                <div class="resume-body">
                    <!-- Objective Section -->
                    <div class="section">
                        <h3 class="section-title">Professional Objective</h3>
                        <div class="objective-text">
                            "To pursue a challenging role in Computer Science and Business Systems where I can apply my knowledge in programming, data analysis, and business solutions to contribute effectively to organizational growth."
                        </div>
                    </div>
                    
                    <!-- Education Section -->
                    <div class="section">
                        <h3 class="section-title">Education</h3>
                        <div class="education-item">
                            <div class="edu-left">
                                <h3>B.E in Computer Science and Business Systems</h3>
                                <p>Maharaja Institute of Technology Mysore</p>
                            </div>
                            <div class="edu-right">
                                <div class="date">2022 - 2026</div>
                                <div class="badge">Currently Pursuing</div>
                            </div>
                        </div>
                        
                        <div class="education-item">
                            <div class="edu-left">
                                <h3>2nd PUC</h3>
                                <p>Gopalswamy Shishuvihara Independent PU College</p>
                            </div>
                            <div class="edu-right">
                                <div class="date">2021 - 2022</div>
                                <div class="badge">Distinction</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Skills Section -->
                    <div class="section">
                        <h3 class="section-title">Technical Skills</h3>
                        <div class="skills-container">
                            <div class="skill-category">
                                <h4>Programming Languages</h4>
                                <div class="skill-tags">
                                    <span class="skill-tag">C/C++</span>
                                    <span class="skill-tag">Python</span>
                                    <span class="skill-tag">Java</span>
                                </div>
                            </div>
                            
                            <div class="skill-category">
                                <h4>Web Technologies</h4>
                                <div class="skill-tags">
                                    <span class="skill-tag">HTML5</span>
                                    <span class="skill-tag">CSS3</span>
                                    <span class="skill-tag">JavaScript</span>
                                </div>
                            </div>
                            
                            <div class="skill-category">
                                <h4>Databases & Tools</h4>
                                <div class="skill-tags">
                                    <span class="skill-tag">SQL</span>
                                    <span class="skill-tag">MongoDB</span>
                                    <span class="skill-tag">PowerBI</span>
                                    <span class="skill-tag">MS Excel</span>
                                    <span class="skill-tag">Tally</span>
                                </div>
                            </div>
                            
                            <div class="skill-category">
                                <h4>Other Skills</h4>
                                <div class="skill-tags">
                                    <span class="skill-tag">AI/ML</span>
                                    <span class="skill-tag">Blockchain</span>
                                    <span class="skill-tag">SEO</span>
                                    <span class="skill-tag">Leadership</span>
                                    <span class="skill-tag">Public Speaking</span>
                                    <span class="skill-tag">Time Management</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Projects Section -->
                    <div class="section">
                        <h3 class="section-title">Projects</h3>
                        <div class="projects-grid">
                            <div class="project-card">
                                <h4>🤖 Personal Bot</h4>
                                <p>An AI system offering assistance across domains, customizable to enhance business efficiency and user engagement.</p>
                            </div>
                            
                            <div class="project-card">
                                <h4>📄 AI Document Assist</h4>
                                <p>A digital helper designed to make document work faster and easier through intelligent automation.</p>
                            </div>
                            
                            <div class="project-card">
                                <h4>🎬 Mini Netflix Recommender</h4>
                                <p>AI-driven recommendation engine that suggests movies, TV shows, and other content to users based on preferences.</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Achievements Section -->
                    <div class="section">
                        <h3 class="section-title">Achievements & Awards</h3>
                        <div class="achievement-list">
                            <div class="achievement-item">
                                <i class="fas fa-trophy"></i>
                                <p><strong>1st Prize</strong> - Unlocking Innovation through Design Thinking (MIT Mysore)</p>
                            </div>
                            
                            <div class="achievement-item">
                                <i class="fas fa-shield-alt"></i>
                                <p><strong>Participated</strong> - National Level 24hrs Hackathon Invaders 5.0 on Cybersecurity (MIT Mysore)</p>
                            </div>
                            
                            <div class="achievement-item">
                                <i class="fas fa-certificate"></i>
                                <p><strong>20+ Bootcamps</strong> - Attended from Letsupgrade Community</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Activities Section -->
                    <div class="section">
                        <h3 class="section-title">Activities</h3>
                        <div class="activity-box">
                            <i class="fas fa-file-invoice"></i>
                            <p><strong>AICTE Activity:</strong> Preparing an actionable business proposal for enhancing village income</p>
                        </div>
                    </div>
                </div>
                
                <div class="resume-footer">
                    <i class="fas fa-code"></i> Mahadevprasad G • Portfolio Resume • Updated 2024
                </div>
            </div>
            
            <script>
                // Auto-trigger print dialog when page loads (optional)
                // Uncomment the line below if you want print dialog to open automatically
                // window.onload = function() { setTimeout(() => window.print(), 500); };
            </script>
        </body>
        </html>
    `);
    
    resumeWindow.document.close();
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Active navigation highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Scroll reveal animations
const revealElements = document.querySelectorAll('.skill-item, .project-card, .achievement-item, .timeline-item, .activity-card');

const reveal = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for reveal elements
revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Add hover effect for project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add CSS for mobile menu and active states
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: var(--primary);
    }
    
    .nav-menu a.active::after {
        width: 100%;
    }
    
    .mobile-menu-btn {
        display: none;
        font-size: 24px;
        cursor: pointer;
        color: var(--dark);
        transition: all 0.3s ease;
    }
    
    .mobile-menu-btn:hover {
        color: var(--primary);
    }
    
    .mobile-menu-btn.active {
        transform: rotate(90deg);
    }
    
    @media (max-width: 768px) {
        .mobile-menu-btn {
            display: block;
        }
        
        .nav-menu {
            position: fixed;
            top: 80px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 80px);
            background: white;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 30px;
            transition: left 0.3s ease;
            z-index: 999;
        }
        
        .nav-menu.show {
            left: 0;
        }
        
        .nav-menu a {
            font-size: 20px;
        }
    }
    
    .loaded .hero-text > * {
        opacity: 0;
        animation-fill-mode: forwards;
    }
`;

document.head.appendChild(style);

// Mobile menu functionality
if (window.innerWidth <= 768) {
    const navbar = document.querySelector('.navbar');
    const navMenu = document.querySelector('.nav-menu');
    const logo = document.querySelector('.logo');
    
    // Create mobile menu button
    const mobileBtn = document.createElement('div');
    mobileBtn.className = 'mobile-menu-btn';
    mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    // Insert button after logo
    logo.parentElement.appendChild(mobileBtn);
    
    // Toggle menu on click
    mobileBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        mobileBtn.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            mobileBtn.classList.remove('active');
        });
    });
}

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add animation to hero section
    const heroElements = document.querySelectorAll('.hero-text > *');
    heroElements.forEach((element, index) => {
        element.style.animation = `fadeInUp 0.6s ease ${index * 0.2}s forwards`;
    });
});