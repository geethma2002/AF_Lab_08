function Card({ image, title, description }) {
  return (
    <article className="card">
      <img className="card-image" src={image} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default Card
