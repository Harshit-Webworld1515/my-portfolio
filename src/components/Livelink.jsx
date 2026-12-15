
import '../styles/livelink.css';

function Livelink({ url }) {
    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="button">
            Live Demo
            <div className="hoverEffect">
                <div></div>
            </div>
        </a>
    );
}

export default Livelink;
