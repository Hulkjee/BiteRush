function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>
                    From Kitchen to <span>Your Doorstep</span>
                </h1>

                <p>
                    Discover delicious meals, explore your favorite
                    foods, and order everything in one place.
                </p>

                <div className="hero-buttons">
                    <a href="#menu" className="order-btn">
                        Order Now
                    </a>

                    <a href="#menu" className="browse-btn">
                        Browse Menu
                    </a>
                </div>
            </div>
            <div className="hero-image">
              <img
                  src="/images/Hero-food.avif"
                  alt="Freshly prepared burgers with toppings and drinks"
              />
                 </div>
        </section>
    )
}

export default Hero