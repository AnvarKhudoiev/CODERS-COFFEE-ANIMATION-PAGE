import { GiHamburgerMenu } from "react-icons/gi";
import { motion } from 'framer-motion'
import type { Dispatch, FC, SetStateAction } from "react";

interface propsType {
    sidebar: boolean,
    setSidebar: Dispatch<SetStateAction<boolean>>,
}

const Navbar: FC<propsType> = ({sidebar, setSidebar}) => {
    return (<nav className="absolute top-0 left-0 w-full pt-10 text-white z-40 ">
        <div className="container">
            <div className="flex gap-[420px] md:justify-between justify-center items-center">
                {/* logo section */}
                <motion.h1
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 10, delay: 0.2 }}
                    className="text-2xl font-semibold">
                    <span className="text-primary">CODERS</span>
                    COFFEE.</motion.h1> 
                {/* Hamburger section */}
                <motion.div
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 10, delay: 0.2 }}
                    onClick={() => setSidebar(!sidebar)}
                >
                    <GiHamburgerMenu className="text-3xl cursor-pointer" />
                </motion.div>
            </div>
        </div>
    </nav>)
}

export default Navbar;