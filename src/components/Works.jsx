import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
    index,
    name,
    subtitle,
    description,
    tags,
    stores,
    image,
    isLogo,
    source_code_link,
}) => {
    return (
        <motion.div variants={fadeIn("up", "spring", index * 0.3, 0.75)}>
            <Tilt
                options={{
                    max: 45,
                    scale: 1,
                    speed: 450,
                }}
                className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full h-full flex flex-col justify-between cursor-pointer"
                onClick={() => window.open(source_code_link, "_blank")}
            >
                <div>
                    <div className="relative w-full h-[210px]">
                        {image !== "project_placeholder" ? (
                            <img
                                src={image}
                                alt={name}
                                className={`w-full h-full rounded-2xl ${isLogo ? "object-contain bg-white p-8" : "object-cover"}`}
                            />
                        ) : (
                            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#1d1836] via-[#2b1f5c] to-[#915eff]/40 border border-[#915eff]/40 flex flex-col items-center justify-center p-4 text-center">
                                <span className="text-white font-black text-[28px] tracking-wide">{name}</span>
                                <span className="text-secondary text-[14px] mt-1">{subtitle}</span>
                            </div>
                        )}

                        <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
                            <div className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer">
                                <div className="text-white text-[14px]">▶</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5">
                        <h3 className="text-white font-bold text-[22px]">{name}</h3>
                        {subtitle && (
                            <p className="text-[#915eff] text-[13px] font-semibold mt-0.5">{subtitle}</p>
                        )}
                        <p className="mt-2 text-secondary text-[14px] leading-[22px]">{description}</p>
                    </div>
                </div>

                <div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <p
                                key={`${name}-${tag.name}`}
                                className={`text-[13px] ${tag.color}`}
                            >
                                #{tag.name}
                            </p>
                        ))}
                    </div>

                    {stores && stores.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                            {stores.map((store) => (
                                <span
                                    key={`${name}-${store}`}
                                    className="text-[12px] font-semibold bg-[#915eff]/20 text-white px-3 py-1 rounded-full border border-[#915eff]/40"
                                >
                                    {store}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </Tilt>
        </motion.div>
    );
};

const Works = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={`${styles.sectionSubText}`}>My work</p>
                <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
            </motion.div>

            <div className="w-full flex">
                <motion.p
                    variants={fadeIn("", "", 0.1, 1)}
                    className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
                >
                    Production React Native and full-stack platforms shipped to Google Play Store and Apple App Store, solving real-world problems across fintech, hospitality, and logistics.
                </motion.p>
            </div>

            <div className="mt-16 flex flex-wrap gap-7">
                {projects.map((project, index) => (
                    <ProjectCard key={`project-${index}`} index={index} {...project} />
                ))}
            </div>
        </>
    );
};

export default SectionWrapper(Works, "work");
