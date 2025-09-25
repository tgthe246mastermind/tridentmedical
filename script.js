document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.nav-links a');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    // --- Font Awesome Icons (as SVG) ---
    // Using inline SVG for icons to avoid external kit dependency issues
    const icons = {
        heart: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="48" height="48"><path fill="currentColor" d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c30.4-28.3 47.6-68 47.6-109.5v-5.8c0-69.9-50.5-129.5-119.4-141C347 36.5 300.6 51.4 268 84L256 96 244 84c-32.6-32.6-79-47.5-124.6-39.9C50.5 55.6 0 115.2 0 185.1v5.8c0 41.5 17.2 81.2 47.6 109.5z"/></svg>',
        stethoscope: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="48" height="48"><path fill="currentColor" d="M128 32c0-17.7-14.3-32-32-32S64 14.3 64 32V96H32c-17.7 0-32 14.3-32 32s14.3 32 32 32H64v64c0 35.3 28.7 64 64 64h64v64c0 17.7 14.3 32 32 32s32-14.3 32-32V352h64c35.3 0 64-28.7 64-64V192h32c17.7 0 32-14.3 32-32s-14.3-32-32-32H448V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V96H320V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V96H192V32c0-17.7-14.3-32-32-32z"/></svg>',
        userMd: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="48" height="48"><path fill="currentColor" d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"/></svg>',
        pills: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="48" height="48"><path fill="currentColor" d="M224 64c-44.2 0-80 35.8-80 80v96c0 44.2 35.8 80 80 80s80-35.8 80-80V144c0-44.2-35.8-80-80-80zM384 144c-44.2 0-80 35.8-80 80v96c0 44.2 35.8 80 80 80s80-35.8 80-80V224c0-44.2-35.8-80-80-80zM64 224c-35.3 0-64 28.7-64 64v80c0 35.3 28.7 64 64 64s64-28.7 64-64v-16h32v16c0 70.7 57.3 128 128 128s128-57.3 128-128v-16h32v16c0 35.3 28.7 64 64 64s64-28.7 64-64v-80c0-35.3-28.7-64-64-64s-64 28.7-64 64v16h-32v-16c0-70.7-57.3-128-128-128S160 153.3 160 224v16H128v-16c0-35.3-28.7-64-64-64z"/></svg>',
        phone: '<svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512"><path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>',
        envelope: '<svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512"><path fill="currentColor" d="M48 64C21.5 64 0 85.5 0 112v288c0 26.5 21.5 48 48 48h416c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H48zM0 112V400c0 8.8 7.2 16 16 16H496c8.8 0 16-7.2 16-16V112c0-8.8-7.2-16-16-16H16c-8.8 0-16 7.2-16 16zM464 160c-17.7 0-32 14.3-32 32s14.3 32 32 32s32-14.3 32-32s-14.3-32-32-32z"/></svg>',
        map: '<svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 576 512"><path fill="currentColor" d="M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 2.7-.2 5.4-.5 8.1V472c0 22.1-17.9 40-40 40H456c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1H416 392c-22.1 0-40-17.9-40-40V448 384c0-17.7-14.3-32-32-32H256c-17.7 0-32 14.3-32 32v64 24c0 22.1-17.9 40-40 40H144 128 96c-22.1 0-40-17.9-40-40V416c-.3-2.7-.5-5.4-.5-8.1l.7-160.2h-32c-17.7 0-32-14.3-32-32.1c0-9 3.6-17.2 9.4-23.1l208-208c12.4-12.4 32.8-12.4 45.3 0l208 208c5.8 5.9 9.4 14.1 9.4 23.1zM352 224a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z"/></svg>',
    };

    // --- Page Content Definitions ---
    const pages = {
        home: `
            <section class="hero">
                <div class="hero-content">
                    <h1>Compassionate Care for a Healthier You</h1>
                    <p>At Wellness Grove, we are dedicated to providing personalized, high-quality medical care for you and your entire family.</p>
                    <div class="hero-buttons">
                        <a href="#appointments" class="btn btn-primary">Book an Appointment</a>
                        <a href="#services" class="btn btn-secondary">Our Services</a>
                    </div>
                </div>
            </section>
            <section id="home-services" class="section">
                <div class="container">
                    <h2 class="section-title">Our Core Services</h2>
                    <p class="section-subtitle">We offer a wide range of services to meet your health needs. Here are some of our key areas of practice.</p>
                    <div class="services-grid">
                        <div class="card service-card">
                            <div class="icon">${icons.heart}</div>
                            <h3>General Checkups</h3>
                            <p>Routine physical exams and preventative care to keep you healthy year-round.</p>
                        </div>
                        <div class="card service-card">
                             <div class="icon">${icons.stethoscope}</div>
                            <h3>Pediatrics</h3>
                            <p>Compassionate and comprehensive care for infants, children, and adolescents.</p>
                        </div>
                        <div class="card service-card">
                            <div class="icon">${icons.userMd}</div>
                            <h3>Chronic Disease Management</h3>
                            <p>Personalized plans for managing conditions like diabetes, hypertension, and more.</p>
                        </div>
                    </div>
                </div>
            </section>
             <section id="testimonials" class="section" style="background-color: var(--light-bg);">
                <div class="container">
                    <h2 class="section-title">What Our Patients Say</h2>
                    <p class="section-subtitle">Your health and satisfaction are our top priorities. See what others have to say about their experience with us.</p>
                    <div class="services-grid">
                        <div class="card testimonial-card">
                            <p>Dr. Eleanor Vance is the most caring and attentive doctor I've ever had. She truly listens and provides excellent care.</p>
                            <div class="testimonial-author">- Sarah L.</div>
                        </div>
                        <div class="card testimonial-card">
                            <p>The entire staff at Wellness Grove is friendly and professional. Scheduling is easy, and I never have to wait long.</p>
                            <div class="testimonial-author">- Michael B.</div>
                        </div>
                        <div class="card testimonial-card">
                            <p>A wonderful clinic for the whole family. They are fantastic with kids and always make us feel comfortable.</p>
                            <div class="testimonial-author">- The Johnson Family</div>
                        </div>
                    </div>
                </div>
            </section>
        `,
        about: `
            <section class="section about-section">
                <div class="container">
                    <h2 class="section-title">About Wellness Grove</h2>
                    <p class="section-subtitle">Meet our dedicated team and learn about our commitment to your health and well-being.</p>
                    <div class="about-content">
                        <div class="about-image">
                            <img src="doctor-photo.png" alt="Dr. Eleanor Vance">
                        </div>
                        <div class="about-text">
                            <h2>Dr. Eleanor Vance, M.D.</h2>
                            <p class="doctor-title">Family Medicine Specialist</p>
                            <p>Dr. Eleanor Vance is a board-certified Family Medicine physician with over 15 years of experience. She earned her medical degree from Johns Hopkins School of Medicine and completed her residency at the Mayo Clinic. Dr. Vance is passionate about preventative care and building long-lasting relationships with her patients.</p>
                            <p>Her mission is to provide a medical home where patients feel heard, respected, and empowered to take an active role in their health. She believes in a holistic approach, considering all aspects of a patient's life to provide the most effective and personalized care possible.</p>
                             <br>
                            <a href="#contact" class="btn btn-primary">Contact Us</a>
                        </div>
                    </div>
                </div>
            </section>
        `,
        services: `
            <section class="section">
                <div class="container">
                    <h2 class="section-title">Our Medical Services</h2>
                    <p class="section-subtitle">We provide a comprehensive range of medical services to ensure you and your family receive the best possible care.</p>
                    <div class="services-grid">
                        <div class="card service-card">
                            <div class="icon">${icons.heart}</div>
                            <h3>Preventative Care</h3>
                            <p>Annual physicals, health screenings, immunizations, and wellness counseling.</p>
                        </div>
                        <div class="card service-card">
                            <div class="icon">${icons.stethoscope}</div>
                            <h3>Pediatric & Adolescent Care</h3>
                            <p>Well-child visits, school physicals, and care for common childhood illnesses.</p>
                        </div>
                        <div class="card service-card">
                            <div class="icon">${icons.userMd}</div>
                            <h3>Adult Medicine</h3>
                            <p>Diagnosis and treatment of acute illnesses and management of chronic conditions.</p>
                        </div>
                        <div class="card service-card">
                            <div class="icon">${icons.pills}</div>
                            <h3>Dermatology Services</h3>
                            <p>Skin checks, mole removal, and treatment for conditions like acne and eczema.</p>
                        </div>
                        <div class="card service-card">
                            <h3>Women's Health</h3>
                            <p>Pap smears, breast exams, and counseling on contraception and family planning.</p>
                        </div>
                        <div class="card service-card">
                            <h3>Minor Procedures</h3>
                            <p>Including suture placement, joint injections, and cryotherapy.</p>
                        </div>
                    </div>
                </div>
            </section>
        `,
        appointments: `
            <section class="section">
                <div class="container">
                    <h2 class="section-title">Book an Appointment</h2>
                    <p class="section-subtitle">Request an appointment online by filling out the form below. Our staff will contact you to confirm your visit.</p>
                    <div class="card form-container">
                        <form id="appointment-form">
                            <div class="form-grid">
                                <div class="form-group half-width">
                                    <label for="name">Full Name</label>
                                    <input type="text" id="name" name="name" required>
                                </div>
                                <div class="form-group half-width">
                                    <label for="phone">Phone Number</label>
                                    <input type="tel" id="phone" name="phone" required>
                                </div>
                                <div class="form-group half-width">
                                    <label for="email">Email Address</label>
                                    <input type="email" id="email" name="email" required>
                                </div>
                                <div class="form-group half-width">
                                    <label for="appointment_type">Appointment Type</label>
                                    <select id="appointment_type" name="appointment_type">
                                        <option>New Patient Visit</option>
                                        <option>Follow-up Visit</option>
                                        <option>Annual Physical</option>
                                        <option>Sick Visit</option>
                                    </select>
                                </div>
                                <div class="form-group half-width">
                                    <label for="preferred_date">Preferred Date</label>
                                    <input type="date" id="preferred_date" name="preferred_date" required>
                                </div>
                                <div class="form-group half-width">
                                    <label for="preferred_time">Preferred Time</label>
                                    <select id="preferred_time" name="preferred_time">
                                        <option>Morning (9am - 12pm)</option>
                                        <option>Afternoon (1pm - 5pm)</option>
                                    </select>
                                </div>
                                <div class="form-group full-width">
                                    <label for="reason">Reason for Visit</label>
                                    <textarea id="reason" name="reason" rows="4"></textarea>
                                </div>
                            </div>
                            <button type="submit" class="btn btn-primary">Request Appointment</button>
                        </form>
                    </div>
                </div>
            </section>
        `,
        resources: `
            <section class="section">
                <div class="container">
                    <h2 class="section-title">Patient Resources</h2>
                    <p class="section-subtitle">Access forms, insurance information, and frequently asked questions to prepare for your visit.</p>
                    <div class="resources-grid">
                        <div class="card resource-card">
                            <h3>New Patient Forms</h3>
                            <p>Save time by filling out your forms before you arrive. Download them here.</p>
                            <a href="#" class="btn btn-secondary" style="margin-top: 1rem;">Download PDF</a>
                        </div>
                        <div class="card resource-card">
                            <h3>Insurance Information</h3>
                            <p>We accept a wide range of insurance providers. Click to see a list of accepted plans.</p>
                            <a href="#" class="btn btn-secondary" style="margin-top: 1rem;">View Providers</a>
                        </div>
                        <div class="card resource-card">
                            <h3>Frequently Asked Questions</h3>
                            <p>Find answers to common questions about billing, appointments, and our policies.</p>
                            <a href="#" class="btn btn-secondary" style="margin-top: 1rem;">Read FAQs</a>
                        </div>
                    </div>
                </div>
            </section>
        `,
        contact: `
            <section class="section">
                <div class="container">
                    <h2 class="section-title">Contact & Location</h2>
                    <p class="section-subtitle">We are conveniently located in Medville. Find our address, hours, and contact information below.</p>
                    <div class="contact-grid">
                        <div class="contact-details">
                            <div class="contact-info">
                                <h3>Contact Information</h3>
                                <p><span class="icon">${icons.map}</span> 123 Health St, Medville, MD 12345</p>
                                <p><span class="icon">${icons.phone}</span> (123) 456-7890</p>
                                <p><span class="icon">${icons.envelope}</span> contact@wellnessgrove.com</p>
                            </div>
                            <div class="office-hours">
                                <h3>Office Hours</h3>
                                <table>
                                    <tr><td>Monday - Friday</td><td>9:00 AM - 5:00 PM</td></tr>
                                    <tr><td>Saturday</td><td>9:00 AM - 1:00 PM</td></tr>
                                    <tr><td>Sunday</td><td>Closed</td></tr>
                                </table>
                            </div>
                        </div>
                        <div class="map-container">
                             <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.219983999942!2d-73.98785368459384!3d40.75797497932693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c64595b3%3A0x155f5f4b333a1e1!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1616686350993!5m2!1sen!2sus" 
                                loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
        `,
        legal: `
            <section class="section">
                <div class="container">
                    <h2 class="section-title">Compliance & Legal</h2>
                    <p class="section-subtitle">Your privacy and rights are important to us. Please review our policies below.</p>
                    <div class="legal-grid">
                        <div class="card legal-card">
                            <h3>Privacy Policy (HIPAA)</h3>
                            <p>Our commitment to protecting your personal health information, in compliance with the Health Insurance Portability and Accountability Act.</p>
                            <a href="#" class="btn btn-secondary" style="margin-top: 1rem;">Read Policy</a>
                        </div>
                        <div class="card legal-card">
                            <h3>Terms of Use</h3>
                            <p>The terms and conditions for using our website and online services.</p>
                            <a href="#" class="btn btn-secondary" style="margin-top: 1rem;">Read Terms</a>
                        </div>
                        <div class="card legal-card">
                            <h3>Accessibility Statement</h3>
                            <p>Information on our efforts to make our website accessible to all users, including those with disabilities.</p>
                            <a href="#" class="btn btn-secondary" style="margin-top: 1rem;">View Statement</a>
                        </div>
                    </div>
                </div>
            </section>
        `
    };

    // --- Router Logic ---
    const router = () => {
        const path = window.location.hash.substring(1) || 'home';
        const pageContent = pages[path] || pages['home']; // Fallback to home
        
        mainContent.innerHTML = pageContent;
        window.scrollTo(0, 0);

        // Update active nav link
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${path}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Close mobile nav on navigation
        if (mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            mobileNavToggle.classList.remove('active');
            document.body.classList.remove('nav-open');
        }

        // Add event listener for appointment form if it exists on the page
        const appointmentForm = document.getElementById('appointment-form');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you for your request! Our staff will contact you shortly to confirm your appointment.');
                appointmentForm.reset();
            });
        }
    };

    // --- Event Listeners ---
    window.addEventListener('hashchange', router);
    window.addEventListener('load', router);

    // Mobile Navigation Toggle
    mobileNavToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        mobileNavToggle.classList.toggle('active');
        document.body.classList.toggle('nav-open');
    });

    // Add click listeners to all nav links for SPA behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // No need to prevent default, hashchange will handle it
            const href = this.getAttribute('href');
            if(pages[href.substring(1)]) {
                 window.location.hash = href;
            }
        });
    });
});

