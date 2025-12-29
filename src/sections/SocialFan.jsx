import { useState } from "react";
import "./SocialFan.css";

export default function SocialFan() {
  const [message, setMessage] = useState("");

  return (
    <section className="fan-section" id="fan">
      <h2 className="fan-title">Social & Fan Engagement</h2>

      {/* Social Links */}
      <div className="social-links">
        <a href="https://instagram.com" target="_blank">Instagram</a>
        <a href="https://twitter.com" target="_blank">Twitter</a>
        <a href="https://youtube.com" target="_blank">YouTube</a>
      </div>

      {/* Fan Message */}
      <div className="fan-form">
        <h3>Leave a Message for Charles</h3>
        <textarea
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button>Send Message</button>
      </div>
    </section>
  );
}