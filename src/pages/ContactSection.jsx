import { useState, useRef } from "react";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import useEmail from "../emailStore";
import emailjs from "@emailjs/browser";
import { toast } from "react-hot-toast";

const ContactSection = () => {
  const { emailMessage, subject, setEmailMessage, setSubject } = useEmail();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject,
    message: emailMessage,
  });
  const [sent, setSent] = useState(false);
  const service_id = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const template_id = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const public_key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const formRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields to send a message.");
      return;
    }

    emailjs.sendForm(service_id, template_id, formRef.current, public_key).then(
      () => {
        console.log("Form data:", formRef.current);
        console.log("SUCCESS!");
        toast.success("Message sent successfully!");
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        setEmailMessage("");
        setSubject("");
      },
      (error) => {
        console.log("FAILED...", error);
        toast.error("Failed to send message.");
      },
    );
    setSent(true);
  };

  return (
    <section
      className="bg-bg-dark-1 text-white py-30 w-full font-primary px-10 lg:px-70 "
      id="contact"
    >
      {/* Top grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
        {/* Left: heading */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl font-extrabold leading-12">
            let's build something
            <br />
            <span className="text-accent">great together</span>
          </h1>
          <p className="text-white/40 mt-5 text-xl leading-relaxed max-w-md text-justify">
            We're always open to new partnerships, ideas, and conversations.
            Reach out through any channel that works for you.
          </p>
        </div>

        {/* Right: contact info */}
        <div>
          <p className="uppercase tracking-widest text-accent mb-6">
            contact details
          </p>
          <div className="grid grid-cols-2 ">
            {[
              { label: "Location", value: "Accra, Ghana", href: "#" },
              {
                label: "Email",
                value: "hello@lioravita.com",
                href: "mailto:hello@lioravita.com",
              },
              {
                label: "Phone",
                value: "+233 00 000 0000",
                href: "tel:+233000000000",
              },
              { label: "WhatsApp", value: "Chat with us", href: "#" },
              { label: "Working hours", value: "Mon – Fri, 9am – 6pm" },
              { label: "Response time", value: "Within 24 hours" },
            ].map(({ label, value, href }) => (
              <div
                key={label}
                className="border-b odd:border-r nth-[5]:border-b-0 nth-[6]:border-b-0 border-bg-dark-2 p-5"
              >
                <p className="uppercase tracking-wider text-white/30 mb-1">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="text-xl font-medium text-white hover:text-accent transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="text-xl font-medium">{value}</span>
                )}
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-10 h-0.5 bg-accent my-7" />

          {/* Social buttons */}
          <div className="flex flex-wrap gap-3">
            {[
              { label: "X / Twitter", href: "#", icon: <FaXTwitter /> },
              { label: "Facebook", href: "#", icon: <FaFacebook /> },
              { label: "Instagram", href: "#", icon: <FaInstagram /> },
              { label: "WhatsApp", href: "#", icon: <FaWhatsapp /> },
            ].map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                className=" text-lg px-6 py-3 rounded-full border border-white/20 text-white hover:bg-accent hover:border-accent hover:text-white transition-all flex gap-3 items-center"
              >
                {icon}
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: email form + useful links */}
      <div className="border-t border-white/10 pt-14 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Form */}
        <div>
          <p className="uppercase tracking-widest text-accent mb-6">
            quick email
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            ref={formRef}
          >
            <div className="grid grid-cols-2 gap-4">
              <input
                className="bg-bg-dark-2 border border-white/10 rounded-3xl px-6 py-6 text-white placeholder:text-fg-2 text-lg outline-none focus:border-accent transition-colors"
                placeholder="Your name"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                value={form.name}
                name="name"
              />
              <input
                className="bg-bg-dark-2 border border-white/10 rounded-3xl px-6 py-6 text-white placeholder:text-fg-2 text-lg outline-none focus:border-accent transition-colors"
                type="email"
                placeholder="Email address"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                value={form.email}
                name="email"
              />
            </div>
            <input
              className="bg-bg-dark-2 border border-white/10 rounded-3xl px-6 py-6 text-white placeholder:text-fg-2 text-lg outline-none focus:border-accent transition-colors"
              placeholder="Subject"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setForm({ ...form, subject: e.target.value });
                console.log(form);
              }}
              name="subject"
            />
            <textarea
              className="bg-bg-dark-2 border border-white/10 rounded-3xl px-6 py-6 text-white placeholder:text-fg-2 text-lg outline-none focus:border-accent transition-colors resize-none h-40"
              placeholder="Tell us about your project or enquiry..."
              value={emailMessage}
              onChange={(e) => {
                setEmailMessage(e.target.value);
                setForm({ ...form, message: e.target.value });
                console.log(form);
              }}
              name="message"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-dark-accent text-white font-bold text-lg tracking-wider py-4 rounded-3xl transition-colors"
            >
              {sent ? "Message sent!" : "Send message →"}
            </button>
          </form>
        </div>

        {/* Useful links */}
        <div>
          <p className="uppercase tracking-widest text-accent mb-6">
            useful links
          </p>
          <h3 className="text-5xl font-extrabold mb-3">
            explore more{" "}
            <span className="text-accent">
              before
              <br />
              you write
            </span>{" "}
            to us
          </h3>
          <p className="text-fg-2 leading-relaxed mb-6">
            Not sure what to ask? Browse our resources to get a clearer picture
            of what we offer.
          </p>
          <div className="flex flex-col">
            {[
              "View our services",
              "See case studies",
              "Read our FAQ",
              "Book a discovery call",
              "Download our company profile",
            ].map((link) => (
              <a
                key={link}
                href="#"
                className="flex justify-between items-center py-4 border-b border-fg-1/10 text-xl text-fg-2 hover:text-accent transition-colors group"
              >
                <span>{link}</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div className="mt-14 pt-6 border-t border-fg-1/10 flex flex-col md:flex-row justify-between items-center gap-3 text-lg text-fg-2">
        <span>© 2026 Liora Vita. All rights reserved.</span>
        <span>Made with care in Accra, Ghana</span>
        <span>Privacy Policy · Terms of Service</span>
      </div>
    </section>
  );
};

export default ContactSection;
