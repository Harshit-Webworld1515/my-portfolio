import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import '../styles/Experience.css';
function Experience() {
    return (
        <div className="container experience mt-5">
            <h1 className='mb-4'> Experience </h1>
            <div className=" d-flex flex-row align-items-center justify-content-start mb-2">
                <div className=" me-3">
                    <img src="/images/Railway.png" alt="Railway" className='train' />
                </div>
                <div className="">
                    <h3>Technical Intern</h3>
                    <strong>Banaras Locomotive Works (BLW), Indian Railways</strong>
                    <p>Duration: 11 June 2026 – 08 July 2026 · On-site</p>
                    <p>Experience details go here.</p>
                </div>
            </div>
            <div>
                <h4>Key Learnings & Responsibilities</h4>
                <ul>
                    <li>Learned about Locomotive Tracking Software (LTS) and its role in locomotive operational and maintenance processes</li>
                    <li>Explored EDP systems and departmental data workflows.</li>
                    <li>Gained exposure to Production Planning and CNC Programming</li>
                </ul>
                <div >
                    <Stack className='chipset' direction="row" spacing={1}>
                        <Chip label="EDP Systems" variant="outlined" />
                        <Chip label="LTS" variant="outlined" />
                        <Chip label="Production Planning" variant="outlined" />
                        <Chip label="CNC Programming" variant="outlined" />
                    </Stack>
                </div>
            </div>
        </div>
    );
}

export default Experience;