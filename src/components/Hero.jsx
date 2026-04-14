import { motion } from "framer-motion";
import { styles } from "../styles";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen mx-auto flex items-center">
      <div
        className={`${styles.paddingX} max-w-7xl mx-auto flex flex-row items-start gap-5 w-full pt-32`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-accent" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-[760px]"
        >
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="text-accent">Giovanny</span>
          </h1>
          <p className="mt-4 text-white text-[16px] sm:text-[18px] font-semibold tracking-wide">
            Software & Machine Learning Engineer · Top 0.2% on Kaggle Notebooks · Handshake AI Fellow
          </p>
          <p className="mt-6 text-secondary text-[16px] sm:text-[18px] leading-[28px] max-w-[680px]">
            I build efficient ML systems where they&apos;re hardest to run —
            browsers, ancient languages, and satellite imagery. From research
            to production.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="bg-accent hover:bg-[#ff8555] transition-colors text-black font-bold py-3 px-6 rounded-lg"
            >
              See my work
            </a>
            <a
              href="/Giovanny_Rodriguez_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-accent hover:text-accent transition-colors text-white font-bold py-3 px-6 rounded-lg"
            >
              Download Résumé
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
