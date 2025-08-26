import { FaMapLocationDot, FaTelegram } from "react-icons/fa6";
import Cards from '../../assets/credit-cards.webp'
import { MdOutlineFacebook } from "react-icons/md";
import { FaInstagram, FaGoogle, FaPhone } from "react-icons/fa";
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-primary to-primaryDark pt-12 pb-8 text-white">
            <div className="container mx-auto px-5 flex  justify-center sm:flex-row sm:justify-between flex-wrap">
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.4,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-[250px] xl:max-w-sm space-y-6 pb-10 md:pb-0">
                    <h2 className="text-3xl font-bold uppercase">Coders Cafe</h2>
                    <p className="text-sm max-w-[300px]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum ea ratione quidem libero, praesentium ab atque? Quidem maxime, numquam dolores</p>
                    <div className="space-y-2">
                        <div className="flex gap-2 items-center">
                            <FaPhone />
                            <span>+1 (123) 456-7890</span>
                        </div>
                        <div className="flex gap-2 items-center">
                            <FaMapLocationDot />
                            <span>Noida, Uttar Pradesh</span>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.6,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-[250px] xl:max-w-sm space-y-6 pb-10 md:pb-0 ">
                    <h2 className="text-3xl font-bold uppercase">Quick Links</h2>
                    <div className="grid grid-cols-2  gap-[20px] xl:gap-[130px]">
                        <ul className="space-y-2">
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact us</li>
                            <li>Privacy Policy</li>
                        </ul>
                        <ul className="space-y-2">
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact us</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.8,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-[250px] xl:max-w-sm space-y-6">
                    <h2 className="text-3xl font-bold uppercase">Follow Us</h2>
                    <ul className="flex items-center gap-3">
                        <li className="text-4xl"><MdOutlineFacebook /></li>
                        <li className="text-3xl"><FaInstagram /></li>
                        <li className="text-3xl"><FaTelegram /></li>
                        <li className="text-3xl"><FaGoogle /></li>
                    </ul>
                    <div>
                        <h3 className="text-xl font-semibold mb-2">Payment Methods</h3>
                        <div>
                            <img src={Cards} alt="Credit cards" />
                        </div>
                    </div>
                </motion.div>
                <p className="text-white text-center mt-8 pt-8 border-t-2 w-full">
                    Copyright © 2024 Company Name. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer;