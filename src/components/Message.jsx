import '../styles/Message.css'
function Message() {
    return (
        <div className="containerM container">
            <div className="form_area">
                <h1 className="title">Send a Message</h1>
                <form action="https://formspree.io/f/xnpvvdpo" method="POST">
                    <div className="form_group d-flex flex-column ">
                        <label className="sub_title" htmlFor="name">Your Name</label>
                        <input placeholder="Enter your full name" className="form_style" type="text" name="name" required />
                    </div>
                    <div className="form_group">
                        <label className="sub_title" htmlFor="email">Your Email</label>
                        <input placeholder="Enter your email" id="email" className="form_style" type="email" name="email" required />
                    </div>
                    <div className="form_group">
                        <label className="sub_title" htmlFor="message">Your Message</label>
                        <textarea placeholder="Enter your message" id="message" className="form_style" type="text" name="message" required />
                    </div>
                    <div>
                        <button className="btnM">SEND MESSAGE</button>
                    </div>
                </form>
            </div>
        </div >
     );
}

export default Message;