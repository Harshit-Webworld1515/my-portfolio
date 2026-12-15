import '../styles/Footer.css'
import FooterCard from './FooterCard';
import Chip from '@mui/material/Chip';
import { Icon } from '@iconify/react';

function Footer() {
    return (
        <div className="container-fluid footer text-center py-3">
            <div className="row">
                <div className="col-6 col-md-4 ps-5">
                    <div className="footerlogo">

                        <h3 className="d-flex align-items-center text-start"><Icon icon="arcticons:handshake-student" width="40" color="#E99F4C" />
                            <i>arshit Tiwari</i>
                        </h3>
                    </div>
                    <div className="footerlocation text-start">
                        <p className="d-flex align-items-center gap-2">
                            <Icon icon="boxicons:location-alt-2" width="20" color="#E99F4C" />
                            Based in Noida, Meerut, India
                        </p>

                        <p className="d-flex align-items-center gap-2">
                            <Icon icon="fluent-mdl2:world" width="20" color="#E99F4C" />
                            Available Worldwide
                        </p>
                        <Chip
                            label="Open to Full-Stack & SDE Opportunities"
                            variant="outlined"
                            sx={{
                                color: "#4ADE80",
                                borderColor: "rgba(74, 222, 128, 0.4)",
                                backgroundColor: "rgba(34, 197, 94, 0.10)",
                                fontWeight: 600,
                                borderRadius: "20px",
                                "&:hover": {
                                    backgroundColor: "rgba(34, 197, 94, 0.18)",
                                },
                            }}
                        />

                        <Chip
                            label="Crafted with ❤️ by Harshit"
                            variant="outlined"
                            sx={{
                                color: "#93C5FD",
                                borderColor: "rgba(96, 165, 250, 0.4)",
                                backgroundColor: "rgba(59, 130, 246, 0.10)",
                                fontWeight: 600,
                                borderRadius: "20px",
                                "&:hover": {
                                    backgroundColor: "rgba(59, 130, 246, 0.18)",
                                },
                            }}
                        />
                    </div>
                    <div>
                    </div>
                </div>
                <div className="col-0 col-md-2 d-none d-md-block"></div>                <div className="col-6 footerInfo">
                    <h4>
                        Acedemics Info
                    </h4>
                    <a href="#about" >About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#experience">Experience</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>
            <div className="bottom fg-contrast-accent">
                <FooterCard />
                <p>Follow me on social media:</p>
            </div>
            <p>&copy; 2026 Harshit's Portfolio. All rights reserved.</p>
        </div>

    );
}

export default Footer;