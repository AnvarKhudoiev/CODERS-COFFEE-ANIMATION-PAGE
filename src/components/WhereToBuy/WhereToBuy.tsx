import Map from '../../assets/world-map.png'
import { motion } from 'framer-motion';

const WhereToBuy = () => {

    return (<section className='pb-[84px]'>
        <div className="container mx-auto flex flex-col sm:flex-row gap-[50px] lg:gap-[180px] items-center px-5 ">
            {/* form */}
            <div className='w-full sm:w-[250px] lg:w-[400px]'>
                <motion.h2
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        type: 'spring',
                        stiffness: 100,
                        damping: 10,
                        delay: 0.2,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="font-bold text-4xl w-[300px] text-darkGray pb-5">
                    Buy our products from anywhere
                </motion.h2>
                <form action="#" className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 100,
                            damping: 10,
                            delay: 0.4,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="space-x-4 flex">
                        <input type="text" className="w-[80%] input-style" placeholder="Name" />
                        <input type="email" className="w-full input-style" placeholder="Email" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 100,
                            damping: 10,
                            delay: 0.6,
                        }}
                        className="space-x-4 flex">
                        <input type="text" className="w-full input-style" placeholder="Country" />
                        <input type="number" className="w-[70%] input-style" placeholder="Zipcode" />
                    </motion.div>
                    <motion.button
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 100,
                            damping: 10,
                            delay: 0.8,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="primary-btn w-full">Order Now</motion.button>
                </form>
            </div>

            {/* map */}
            <div>
                <motion.img
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                        type: 'spring',
                        stiffness: 100,
                        damping: 10,
                        delay: 1,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    src={Map} alt="Map" className='w-full sm:w-[500px]' />
            </div>
        </div>
    </section>)

}

export default WhereToBuy;