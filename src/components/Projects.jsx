import ProjectCard from "./ProjectCard";
function Projects() {
    return (
        <div className="container projects ">
            <div className="row g-1">
            <h1 className="text-center mb-5">My Projects </h1>
                <div className="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
                    <ProjectCard
                        title="Wanderlust"
                        image="/images/wanderlust.png"
                        url="https://wanderlust-airbnb-2qpt.onrender.com/listings"
                        giturl="https://github.com/Harshit-Webworld1515/wanderlust-airbnb-clone"
                        description="A full-stack accommodation listing platform where users can explore properties, create listings and manage reviews. Built using Node.js, Express, MongoDB, EJS, Passport.js, Cloudinary and Mapbox."
                        techStack={["Node.js", "Express", "MongoDB", "EJS", "Mapbox"]}
                    />
                </div>
                <div className="col-12 col-md-6 col-lg-4  d-flex justify-content-center">
                    <ProjectCard
                        title="MeetSpace"
                        image="/images/videocall.png"
                        url="https://meetspacefrontend-8v0s.onrender.com"
                        giturl="https://github.com/Harshit-Webworld1515/MeetSpace"
                        description="A real-time video conferencing platform featuring secure user authentication, video calling, instant messaging and screen sharing. Built using React, Node.js, Express, MongoDB, Socket.IO and WebRTC."
                        techStack={["React", "Node.js", "MongoDB", "WebRTC", "Socket.IO"]}
                    />
                </div>
                <div className="col-12 col-md-6 col-lg-4  d-flex justify-content-center">
                    <ProjectCard
                        title="Zerodha Clone"
                        image="/images/zerodha.png"
                        url="https://zerodha-clone-by69.vercel.app/"
                        giturl="https://github.com/Harshit-Webworld1515/zerodha-clone"
                        description="A full-stack trading platform inspired by Zerodha, featuring user authentication, portfolio management, holdings and positions dashboards. Developed using React, Node.js, Express and MongoDB."
                        techStack={["React", "Node.js", "Express", "MongoDB"]}
                    />
                </div>
            </div>
        </div>
    );
}

export default Projects;