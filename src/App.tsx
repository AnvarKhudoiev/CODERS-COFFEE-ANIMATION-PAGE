import AddBanner from './components/AddBanner/AddBanner';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import WhereToBuy from './components/WhereToBuy/WhereToBuy';

function App() {
  return (

    <main className='overflow-x-hidden'>
      <Hero />
      <Services />
      <WhereToBuy />
      <AddBanner />
      <Footer/>
    </main>

  )
}

export default App
