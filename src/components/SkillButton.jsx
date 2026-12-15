import '../styles/skillbutton.css';
import { Icon } from '@iconify/react';
function SkillButton({ text,icon }) {
    return (
        <>
            <div className="btn-wrapper">
                <div className="line horizontal top"></div>
                <div className="line vertical right"></div>
                <div className="line horizontal bottom"></div>
                <div className="line vertical left"></div>

                <div className="dot top left"></div>
                <div className="dot top right"></div>
                <div className="dot bottom right"></div>
                <div className="dot bottom left"></div>

                <button className="btn">
                    <Icon icon={icon} width="60" height="20" />
                    <span className="btn-text">{text}</span>
                    
                </button>
            </div>

        </>
    );
}

export default SkillButton;