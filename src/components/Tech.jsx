import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I work with</p>
        <h2 className={styles.sectionHeadText}>Stack.</h2>
      </motion.div>
      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-12 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-6"
      >
        {technologies.map((technology) => (
          <div
            key={technology.name}
            className="flex flex-col items-center gap-2 p-4 bg-tertiary rounded-xl border border-white/5 hover:border-accent/50 transition-colors"
          >
            <img
              src={technology.icon}
              alt={technology.name}
              className="w-10 h-10 object-contain"
            />
            <p className="text-secondary text-[12px] text-center">
              {technology.name}
            </p>
          </div>
        ))}
      </motion.div>
    </>
  );
};

const TechComponent = SectionWrapper(Tech, "");
export default TechComponent;
