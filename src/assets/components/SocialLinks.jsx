import React from "react";

import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    url: "https://www.linkedin.com/in/gokul-thiruvenkatasamy-131108309?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    className: "linkedin",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    url: "https://www.instagram.com/gokul_cool7?stkn=MWhocGNmeXQzd2M3Yg==",
    className: "instagram",
  },
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/share/1EMDvNVYq7/",
    className: "facebook",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    url: "https://wa.me/+919600499606",
    className: "whatsapp",
  },
];

function SocialLinks() {
  return (
    <section className="social-section">

      <h3 className="social-heading">
        Connect With Me
      </h3>

      <div className="social-icons">

        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`social-icon ${social.className}`}
            aria-label={social.name}
            title={social.name}
          >
            {social.icon}
          </a>
        ))}

      </div>

    </section>
  );
}

export default SocialLinks;