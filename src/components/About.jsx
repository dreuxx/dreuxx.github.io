import PropTypes from "prop-types";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import me from "../assets/me.jpeg";

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt
      options={{
        max: 45,
        scale: 1,
        speed: 450,
      }}
      className="xs:w-[250px] w-full"
    >
      <motion.div
        variants={fadeIn("right", "spring", 0.2 * index, 0.6)}
        className="w-full rounded-xl border border-white/10 hover:border-accent/50 transition-colors"
      >
        <div className="bg-tertiary rounded-xl py-5 px-12 min-h-[220px] flex justify-evenly items-center flex-col">
          <img
            src={icon}
            alt="web-development"
            className="w-16 h-16 object-contain"
          />

          <h3 className="text-white text-[20px] font-bold text-center">
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

// Prop validation
ServiceCard.propTypes = {
  index: PropTypes.number.isRequired, // index is required and must be a number
  title: PropTypes.string.isRequired, // title is required and must be a string
  icon: PropTypes.string.isRequired, // icon is required and must be a string (URL)
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 flex flex-col md:flex-row gap-8 items-start max-w-4xl"
      >
        <img
          src={me}
          alt="Giovanny Rodríguez"
          className="w-40 h-40 md:w-52 md:h-52 rounded-2xl object-cover border border-white/10 flex-shrink-0"
        />
        <p className="text-secondary text-[17px] leading-[30px]">
          My first real program was a game bot that replaced a 7-hour daily
          grind with a 54-minute script. I&apos;ve been chasing that same
          feeling ever since — making small systems do disproportionately
          big things. I read more papers than I should, ship more Kaggle
          submissions than I sleep, and care about code that a reviewer can
          trust and models that survive deployment.
        </p>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.2, 1)}
        className="mt-6 flex flex-wrap gap-4"
      >
        <a
          href="/Giovanny_Rodriguez_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white/20 hover:border-accent hover:text-accent transition-colors py-3 px-6 rounded-lg text-white font-semibold"
        >
          Download Résumé
        </a>
        <a
          href="https://www.linkedin.com/in/giovannyr/"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white/20 hover:border-accent hover:text-accent transition-colors py-3 px-6 rounded-lg text-white font-semibold"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/dreuxx"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white/20 hover:border-accent hover:text-accent transition-colors py-3 px-6 rounded-lg text-white font-semibold"
        >
          GitHub
        </a>
        <a
          href="https://www.kaggle.com/giovannyrodrguez"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white/20 hover:border-accent hover:text-accent transition-colors py-3 px-6 rounded-lg text-white font-semibold"
        >
          Kaggle
        </a>
      </motion.div>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

const AboutComponent = SectionWrapper(About, "about");
export default AboutComponent;