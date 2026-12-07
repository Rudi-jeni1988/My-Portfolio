import { useState } from 'react';

const initialForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
};

function Contact() {
    const [formData, setFormData] = useState(initialForm);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (submitted) {
            setSubmitted(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
        setFormData(initialForm);
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <div className="section-heading text-center">
                    <p className="section-subtitle">GET IN TOUCH</p>
                    <h2>
                        Contact <span>Me</span>
                    </h2>
                    <div className="heading-line"></div>
                </div>

                <div className="row g-4 mt-2 align-items-stretch">
                    <div className="col-lg-5">
                        <div className="portfolio-card contact-info-card h-100">
                            <h3>Let's Build Something Great</h3>
                            <p className="contact-intro">
                                Open to Senior Frontend Developer opportunities, UI engineering
                                roles, and web application projects. Feel free to reach out directly.
                            </p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <i className="bi bi-geo-alt"></i>
                                    </div>
                                    <div>
                                        <span>Location</span>
                                        <p>Chennai, Tamil Nadu, India</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <i className="bi bi-envelope"></i>
                                    </div>
                                    <div>
                                        <span>Email</span>
                                        <a href="mailto:rudi.jeni@gmail.com">rudi.jeni@gmail.com</a>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <i className="bi bi-telephone"></i>
                                    </div>
                                    <div>
                                        <span>Phone</span>
                                        <a href="tel:+919884658289">+91 9884658289</a>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <i className="bi bi-linkedin"></i>
                                    </div>
                                    <div>
                                        <span>LinkedIn</span>
                                        <a
                                            href="https://www.linkedin.com/in/rudith-jenifa-bb2117210"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            rudith-jenifa-bb2117210
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="portfolio-card contact-form-card h-100">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label htmlFor="contact-name" className="form-label">
                                            Your Name
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            name="name"
                                            className="form-control portfolio-input"
                                            placeholder="Enter your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label htmlFor="contact-email" className="form-label">
                                            Your Email
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            name="email"
                                            className="form-control portfolio-input"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label htmlFor="contact-subject" className="form-label">
                                            Subject
                                        </label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            name="subject"
                                            className="form-control portfolio-input"
                                            placeholder="Project inquiry or role"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label htmlFor="contact-message" className="form-label">
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            rows="5"
                                            className="form-control portfolio-input"
                                            placeholder="Write your message..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>

                                    {submitted && (
                                        <div className="col-12">
                                            <div className="contact-success" role="status">
                                                <i className="bi bi-check-circle me-2"></i>
                                                Thank you for reaching out! For immediate response, email{' '}
                                                <a href="mailto:rudi.jeni@gmail.com">rudi.jeni@gmail.com</a>.
                                            </div>
                                        </div>
                                    )}

                                    <div className="col-12">
                                        <button type="submit" className="btn primary-btn">
                                            Send Message
                                            <i className="bi bi-send ms-2"></i>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
