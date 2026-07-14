import "./Header.css";

import ThemeToggle from "../ThemeToggle/ThemeToggle";

import { motion } from "framer-motion";

import profile from "../../assets/profile.jpeg";

function Header(){

    return(

        <motion.header

        initial={{opacity:0,y:-40}}

        animate={{opacity:1,y:0}}

        transition={{duration:.7}}

        className="hero"

        >

            <div className="profile">

                <img
                src={profile}
                alt=""
                />

                <span className="online"/>

            </div>

            <div className="hero-content">

                <h1>

                    Hi 👋, I'm

                    <span>

                        Nayab Nisar

                    </span>

                </h1>

                <h3>

                    🚀 Software Engineer

                    <span>|</span>

                    Full Stack Developer

                    <span>|</span>

                    MERN Stack Developer

                </h3>

                <p>

                    I build scalable web applications,
                    enterprise software,
                    and modern digital experiences using
                    MERN,
                    React,
                    Node.js,
                    ASP.NET Core
                    and WordPress.

                </p>

            </div>

            <div className="right-section">

                <ThemeToggle/>

            </div>

        </motion.header>

    )

}

export default Header;