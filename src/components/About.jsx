import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import '../styles/about.css';

function About() {
    return (
        <>
            <div className="container">
                <div className="row py-5">
                    <div className="col-12 col-md-8">
                        <h1>About Me</h1>
                        <p>
                            I'm a final-year B.Tech Information Technology student with a strong interest in full-stack development and software engineering.
                        </p>
                        <p>
                            I enjoy building responsive web applications and real-time experiences using React.js, Node.js, Express.js, and MongoDB. I've worked on projects like MeetSpace, Zerodha Clone, and Wanderlust, where I've explored authentication, APIs, WebRTC, and Socket.IO.
                        </p>
                        <p>
                            Alongside development, I'm strengthening my problem-solving skills through Java and Data Structures & Algorithms. I'm looking forward to learning, collaborating, and contributing to impactful software projects.
                        </p>
                    </div>
                    <div className="col-12 col-md-4 d-flex flex-column justify-content-center">
                        <div className="about-card projects-card">
                            <a href="#projects">
                                <div className="card-icon">🚀</div>
                                <h3>3+ Projects Built</h3>
                                <p>Building real-world web applications with modern technologies.</p>
                            </a>
                        </div>
                        <div className="about-card dsa-card">
                            <a href="https://github.com/Harshit-Webworld1515/DSA-With-Java"
                                target='_blank'
                            >
                                <div className="card-icon">🧠</div>
                                <h3>200+ DSA Problems</h3>
                                <p>Practicing Java and strengthening problem-solving skills.</p>
                            </a>
                        </div>
                        <div className="about-card education-card">
                            <a href="#education">
                                <div className="card-icon">🎓</div>
                                <h3>2027 B.Tech IT</h3>
                                <p>Final-year Information Technology student.</p>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default About;