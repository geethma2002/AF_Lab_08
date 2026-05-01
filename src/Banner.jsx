import Button from './Button'

function Banner({ message, ctaText, onCtaClick }) {
  return (
    <section className="banner" aria-labelledby="banner-heading">
      <h2 id="banner-heading">{message}</h2>
      <Button variant="secondary" size="large" onClick={onCtaClick}>
        {ctaText}
      </Button>
    </section>
  )
}

export default Banner
