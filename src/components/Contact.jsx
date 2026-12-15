import ContactCard from "./ContactCard";
import { Icon } from '@iconify/react';
import '../styles/Contact.css';
function Contact() {
    return (
        <div className="container my-5">
            <h1 className="mb-3 text-center">Get in Touch</h1>
            <div className="contact-cards">
                <ContactCard
                    icon={<Icon icon="mdi:github" width="35" />}
                    title="GitHub"
                    description="Explore my projects"
                    link="https://github.com/Harshit-Webworld1515"
                />

                <ContactCard
                    icon={<Icon icon="mdi:linkedin" width="35" color="#1877F2"/>}
                    title="LinkedIn"
                    description="Connect with me"
                    link="https://www.linkedin.com/in/harshit-tiwari-492b88450/"
                />

                <ContactCard
                    icon={<Icon icon="logos:google-gmail" width="35" />}
                    title="Email"
                    description="Send me an email"
                    link="mailto:harshitpandit3525@gmail.com"
                />
            </div>
        </div>
    );
}

export default Contact;