import { Icon } from '@iconify/react';
function FooterCard() {
  return (
    <div className="share">

      {/* GitHub */}
      <a
        className="btn1"
        href="https://github.com/Harshit-Webworld1515"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon icon="mdi:github" width="30" height="30" />

        <span className="tooltiptext1">
          <div className="card">
            <Icon icon="mdi:github" width="24" />
          </div>
          <div className="username">@Harshit-Webworld1515</div>
        </span>
      </a>

      {/* LinkedIn */}
      <a
        className="btn2"
        href="https://www.linkedin.com/in/your-linkedin-id/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon icon="mdi:linkedin" width="30" height="30" />

        <span className="tooltiptext2">
          <div className="card">
            <Icon icon="mdi:linkedin" width="24" />
          </div>
          <div className="username">LinkedIn Profile</div>
        </span>
      </a>

      {/* Email */}
      <a
        className="btn3"
        href="mailto:harshitpandit3525@gmail.com"
      >
        <Icon icon="mdi:email" width="30" height="30" />

        <span className="tooltiptext3">
          <div className="card">
            <Icon icon="mdi:email" width="24" />
          </div>
          <div className="username">
            harshitpandit3525@gmail.com
          </div>
        </span>
      </a>

    </div>
  );


}

export default FooterCard;
