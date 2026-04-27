import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <p className="contact-overline">
        <span className="section-num">06.</span> What's Next?
      </p>
      <h2 className="contact-heading">Get In Touch</h2>
      <p className="contact-desc">
        Although I'm not currently looking for any new opportunities, my inbox is always open.
        Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </p>
      <a href="mailto:abdulmomin@example.com" className="contact-btn">
        Say Hello
      </a>
    </section>
  );
}
