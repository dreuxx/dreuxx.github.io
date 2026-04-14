import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_dbjf8ca",
        "template_1svcakx",
        {
          form_name: form.name,
          to_name: "Giovanny",
          from_email: form.email,
          to_email: "giovanny.rodriguezcv@gmail.com",
          message: form.message,
        },
        "k74lAJPtj2xeOSNbQ"
      )
      .then(() => {
        setLoading(false);
        alert("Thank you. I will get back to you as soon as possible.");

        setForm({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
        alert("Something went wrong");
      });
  };

  return (
    <div className="xl:mt-12 xl:flex-row flex-col flex gap-10">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl w-full border border-white/5"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-accent font-medium transition-colors"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-accent font-medium transition-colors"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What's your message?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-accent font-medium transition-colors"
            />
          </label>
          <button
            type="submit"
            className="bg-accent hover:bg-[#ff8555] transition-colors py-3 px-8 outline-none w-fit text-black font-bold rounded-lg"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 w-full flex flex-col gap-4 justify-center"
      >
        <div className="bg-tertiary p-8 rounded-2xl border border-white/5">
          <p className="text-secondary text-[14px] uppercase tracking-wider mb-4">
            Or reach out directly
          </p>
          <div className="flex flex-col gap-3 text-white">
            <a
              href="mailto:giovanny.rodriguezcv@gmail.com"
              className="hover:text-accent transition-colors"
            >
              📧 giovanny.rodriguezcv@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/giovannyr/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              💼 linkedin.com/in/giovannyr
            </a>
            <a
              href="https://github.com/dreuxx"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              🐙 github.com/dreuxx
            </a>
            <a
              href="https://www.kaggle.com/giovannyrodrguez"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              📊 kaggle.com/giovannyrodrguez
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ContactComponent = SectionWrapper(Contact, "contact");
export default ContactComponent;
