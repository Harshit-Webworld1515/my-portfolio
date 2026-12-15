import { Icon } from '@iconify/react';
import '../styles/ContactCard.css';
function ContactCard({ title, description, link, icon }) {
    return (
        <>
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
            >
                <div className="contact-card">
                    <div className="contact-icon">
                        {icon}
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                </div>
            </a>
        </>
    );
}

export default ContactCard;