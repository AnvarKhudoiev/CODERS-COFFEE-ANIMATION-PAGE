import { motion } from 'framer-motion'
import { type Variants } from "framer-motion";
import { servicesData } from '../../utils/servicesData';


const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1, y: 0,
        transition: {
            // duration: 0.4 // Increased duration for smoother amimation
            type: 'spring',
            stiffness: 150,
            damping: 10,
            ease: 'easeInOut'  // Use an easing function
        },
    },
};

const containerVariants: Variants = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: {
            delay: 0.6,
            staggerChildren: 0.4 // delay between animations
        },
    },
};

const Services = () => {

    return (
        <section className='pb-[40px]'>
            <div className="container mx-auto my-16 space-y-4">
                {/* header section */}
                <div className="text-center max-w-lg mx-auto space-y-2">
                    <motion.h1
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 150, damping: 10, delay: 0.2 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-3xl font-bold text-lightGray">
                        Fresh and <span className="text-primary">Tasty coffee</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 150, damping: 10, delay: 0.6 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-sm opacity-50">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                        Eos reprehenderit eum ducimus, distinctio cum eaque totam voluptatem ex dolorem fuga.
                    </motion.p>
                </div>
                {/* card section */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{once: true, amount:0.8}}
                    className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
                    {servicesData.map((service) => (
                        <motion.div
                            variants={cardVariants}
                            key={service.id} className='text-center p-7 space-y-6'>
                            <img src={service.image} alt={service.title} className='img-shadow2 max-w-[200px] mx-auto hover:scale-110 duration-300 cursor-pointer' />
                            <div className='space-y-2'>
                                <h3 className='text-2xl font-bold text-primary'>{service.title}</h3>
                                <p className='text-darkGray'>{service.subtitle}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}


export default Services;