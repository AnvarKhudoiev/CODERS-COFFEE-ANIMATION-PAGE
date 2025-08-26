import GooglePlay from '../../assets/play_store.png';
import AppStore from '../../assets/app_store.png';
import { motion } from 'framer-motion';

const AddBanner = () => {
    return (<section className="pb-[40px]">
        <div className="container mx-auto px-5">
            <div className="bg-image rounded-xl w-full sm:min-h-[400px] sm:flex sm:items-center sm:justify-end">
                <div className='max-w-xl space-y-6'>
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
                        className='font-semibold text-2xl text-center sm:text-4xl'>
                        Download the app
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 100,
                            damping: 10,
                            delay: 0.4,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        className='text-center sm:px-20'>
                        Lorem ipsum dolor sit amet consedolor sit amet consectetur adipisicing elit. Officiis
                    </motion.p>
                    <div className='flex justify-center items-center gap-4'>
                        <motion.a
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                type: 'spring',
                                stiffness: 100,
                                damping: 10,
                                delay: 0.6,
                            }}
                            viewport={{ once: true, amount: 0.2 }} href="#" className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]'>
                            <img src={GooglePlay} alt="Google Play" />
                        </motion.a>
                        <motion.a
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                type: 'spring',
                                stiffness: 100,
                                damping: 10,
                                delay: 0.8,
                            }}
                            viewport={{ once: true, amount: 0.2 }}
                            href="#" className='max-w-[150px] sm:max-w-[120px] md:max-w-[200px]'>
                            <img src={AppStore} alt="App Store" />
                        </motion.a>
                    </div>
                </div>
            </div>
        </div>
    </section>)

}
export default AddBanner;