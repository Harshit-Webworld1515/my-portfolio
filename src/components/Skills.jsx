import SkillButton from './SkillButton';
import '../styles/Skills.css';
function Skills() {
    return (
        <>
            <div className="container">
                <h1 style={{
                    textAlign: 'center',
                    color: '#333',
                    marginBottom: '20px',
                }}> My Skills</h1>
                <h3>Frontend Development</h3>
                <div className="d-flex flex-wrap  skills-container">
                    <SkillButton text="HTML" icon="devicon:html5" />
                    <SkillButton text="CSS" icon="devicon:css3" />
                    <SkillButton text="JavaScript" icon="devicon:javascript" />
                    <SkillButton text="React" icon="devicon:react" />
                    <SkillButton text="Bootstrap" icon="devicon:bootstrap" />
                    <SkillButton text="Material-UI" icon="devicon:materialui" />
                    <SkillButton text="Tailwind CSS" icon="devicon:tailwind" />
                </div>
                <br />
                <br />
                <h3>Backend Development</h3>
                <div className="d-flex flex-wrap  skills-container">
                    <SkillButton text="Node.js" icon="devicon:nodejs" />
                    <SkillButton text="Express.js" icon="devicon:express" />
                    <SkillButton text="webrtc" icon="devicon:webrtc" />
                    <SkillButton text="Socket.io" icon="devicon:socketio" />
                    <SkillButton text="MVC Architecture" icon="devicon:architecture" />
                    <SkillButton text="RESTful APIs" icon="devicon:api" />
                    <SkillButton text="EJS Templating" icon="devicon:ejs" />
                    <SkillButton text="Authentication & Authorization" />
                </div>
                <br />
                <h3>Database and Tools</h3>
                <div className="d-flex flex-wrap gap-1 skills-container">
                    <SkillButton text="MongoDB" icon="devicon:mongodb" />
                    <SkillButton text="MySQL" icon="devicon:mysql" />
                    <SkillButton text="Mongoose" icon="devicon:mongoose" />
                    <SkillButton text="SQL" icon="devicon:sql" />
                    <SkillButton text="GitHub" icon="devicon:github" />
                    <SkillButton text="Postman" icon="devicon:postman" />
                </div>
                <br />
                <h3>Programming & Core Concepts</h3>
                <div className="d-flex flex-wrap gap-1 skills-container">
                    <SkillButton text="Java" icon="devicon:java" />
                    <SkillButton text="OOP Concepts" icon="devicon:oop" />
                    <SkillButton text="Data Structures & Algorithms" icon="devicon:algorithm" />
                </div>
            </div>
            <br />
            <br />
        </>
    );
}

export default Skills;