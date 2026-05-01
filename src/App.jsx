import Greeting from './Greeting'
import NavBar from './NavBar'
import Banner from './Banner'
import Button from './Button'
import Card from './Card'
import Testimonial from './Testimonial'
import Footer from './Footer'
import './App.css'

const cardData = {
  image:
    'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=800&q=80',
  title: 'Web Development Service',
  description:
    'Build responsive and modern web applications tailored to your business.',
}

const testimonialData = {
  quote: 'Excellent service! The team delivered exactly what we needed.',
  name: 'Geethma Dias',
  photo:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
}

function App() {
  return (
    <main className="app">
      <NavBar />

      {/* Home section content */}
      <section id="home" className="page-section">
        <Greeting />
        <Banner
          message="Special offer: Get 20% off all services this week!"
          ctaText="Claim Offer"
        />
      </section>

      {/* About section showcases reusable components */}
      <section id="about" className="page-section">
        <section className="buttons-showcase" aria-label="Button examples">
          <Button variant="primary" size="small">
            Small Button
          </Button>
          <Button variant="primary" size="medium">
            Medium Button
          </Button>
          <Button variant="secondary" size="large">
            Large Button
          </Button>
        </section>

        <Card
          image={cardData.image}
          title={cardData.title}
          description={cardData.description}
        />

        <Testimonial
          quote={testimonialData.quote}
          name={testimonialData.name}
          photo={testimonialData.photo}
        />
      </section>

      <section id="contact" className="page-section">
        <Footer />
      </section>
    </main>
  )
}

export default App
