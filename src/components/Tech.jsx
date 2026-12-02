import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { skillCategories } from "../constants";
import { textVariant } from "../utils/motion";
import reactNativeLogo from "../assets/ReactNative.png";
import jsLogo from "../assets/jsIconGreen.svg";
import mongodbLogo from "../assets/MongoDB_Logomark_ForestGreen.svg";
import firebaseLogo from "../assets/Logomark_Full Color.svg";
import githubLogo from "../assets/github.png";
import newLogo from "../assets/idOVf4IBIE_logos.jpeg";
import htmlLogo from "../assets/html.svg";
import cssLogo from "../assets/css-3.png";
import androidStudioLogo from "../assets/icons8-android-studio.svg";
import xcodeLogo from "../assets/xcode-seeklogo.svg";
import devopsLogo from "../assets/devops.png";
import latestLogo from "../assets/ids8Gcp_8Q_1770630968651.png";
import appsFlyerLogo from "../assets/AppsFlyer_idZaZLy7nj_8.svg";

const Tech = () => {
    return (
        <div>
            <motion.div variants={textVariant()}>
                <p className={`${styles.sectionSubText} text-center`}>
                    Technical Stack
                </p>
                <h2 className={`${styles.sectionHeadText} text-center`}>
                    Skills &amp; Technologies.
                </h2>
            </motion.div>

            <div className="mt-12 flex flex-row flex-wrap justify-center gap-8">
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={reactNativeLogo} alt="React Native logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={jsLogo} alt="JavaScript logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={mongodbLogo} alt="MongoDB logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={firebaseLogo} alt="Firebase logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-black rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={githubLogo} alt="GitHub logo" className="w-full h-full object-contain brightness-0 invert" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card overflow-hidden">
                    <img src={newLogo} alt="TypeScript / Tooling logo" className="w-full h-full object-cover" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={htmlLogo} alt="HTML5 logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={cssLogo} alt="CSS3 logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={androidStudioLogo} alt="Android Studio logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={xcodeLogo} alt="Xcode logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={devopsLogo} alt="DevOps logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card overflow-hidden">
                    <img src={latestLogo} alt="Tech logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex justify-center items-center bg-white rounded-3xl p-2 w-24 h-24 shadow-card">
                    <img src={appsFlyerLogo} alt="AppsFlyer logo" className="w-full h-full object-contain" />
                </div>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillCategories.map((group) => (
                    <div
                        key={group.category}
                        className="bg-tertiary p-6 rounded-2xl border border-[#915eff]/30 shadow-card"
                    >
                        <h3 className="text-white text-[18px] font-bold mb-4 flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#915eff] inline-block" />
                            {group.category}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <span
                                    key={item}
                                    className="bg-black-200 text-white-100 text-[13px] px-3 py-1.5 rounded-lg border border-white/10"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SectionWrapper(Tech, "skills");
