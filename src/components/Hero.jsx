import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { Icon } from '@iconify/react';
import '../styles/Hero.css';

function Hero() {
  return (
    <div className="container hero mt-3">
      <div className="row">
        <div className="col-6 d-flex flex-column justify-content-center">
          <h1 className='mb-3'>Hello<Icon icon="emojione:waving-hand" /> Visitor! </h1>
          <h3>My Name is <span>Harshit</span></h3>
          <p>I am a Full Stack Web Developer specializing in building modern web applicationsand real-time digital experiences.</p>
          <p>I focus on creating efficient, scalable, and user-friendly web solutions.</p>
          <Stack direction="row" spacing={1}>
            <Chip label="Available for opportunities" color="success" variant="outlined" />
          </Stack>
          <div className="d-flex flex-wrap mt-3 gap-2">
            <a href="#projects" className="buttonH me-3">
              View Projects →
            </a>
            <a href="#contact" className="buttonH">
              Contact Me →
            </a>
          </div>
        </div>
        <div className="col-6 d-flex justify-content-center align-items-center">
          <div className="hero-image-wrapper">
            <img
              src="/images/portfoliopic.jpg"
              alt="Harshit - Full Stack Developer"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Hero;