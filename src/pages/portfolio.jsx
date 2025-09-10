import React, { useEffect, useState } from "react";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";
import { useNavigate } from "react-router-dom";

const portfolioItems = [
  {
    id: 1,
    category: "app",
    title: "App 1",
    image: "assets/img/portfolio/app-1.jpg",
    gallery: "portfolio-gallery-app",
  },
  {
    id: 2,
    category: "product",
    title: "Product 1",
    image: "assets/img/portfolio/product-1.jpg",
    gallery: "portfolio-gallery-product",
  },
  {
    id: 3,
    category: "branding",
    title: "Branding 1",
    image: "assets/img/portfolio/branding-1.jpg",
    gallery: "portfolio-gallery-branding",
  },
  {
    id: 4,
    category: "books",
    title: "Books 1",
    image: "assets/img/portfolio/books-1.jpg",
    gallery: "portfolio-gallery-books",
  },
  // 👉 Add rest of your portfolio items here
];

const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    GLightbox({ selector: ".glightbox" });
  }, []);

  const filteredItems =
    filter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  const redirectPage = () => {
    navigate("/PortfolioDetails");
  };

  return (
    <section id="portfolio" className="portfolio section light-background">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Portfolio</h2>
        <p>
          Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex
          aliquid fuga eum quidem. Sit sint consectetur velit.
        </p>
      </div>

      <div className="container">
        {/* Portfolio Filters */}
        <ul
          className="portfolio-filters"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <li
            onClick={() => setFilter("all")}
            className={filter === "all" ? "filter-active" : ""}
          >
            All
          </li>
          <li
            onClick={() => setFilter("app")}
            className={filter === "app" ? "filter-active" : ""}
          >
            App
          </li>
          <li
            onClick={() => setFilter("product")}
            className={filter === "product" ? "filter-active" : ""}
          >
            Product
          </li>
          <li
            onClick={() => setFilter("branding")}
            className={filter === "branding" ? "filter-active" : ""}
          >
            Branding
          </li>
          <li
            onClick={() => setFilter("books")}
            className={filter === "books" ? "filter-active" : ""}
          >
            Books
          </li>
        </ul>

        {/* Portfolio Items */}
        <div
          className="row gy-4 isotope-container"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`col-lg-4 col-md-6 portfolio-item filter-${item.category}`}
            >
              <div className="portfolio-content h-100">
                <img src={item.image} className="img-fluid" alt={item.title} />
                <div className="portfolio-info">
                  <h4>{item.title}</h4>
                  <p>Lorem ipsum, dolor sit amet consectetur</p>
                  <a
                    href={item.image}
                    title={item.title}
                    data-gallery={item.gallery}
                    className="glightbox preview-link"
                  >
                    <i className="bi bi-zoom-in"></i>
                  </a>
                  <a
                    onClick={redirectPage}
                    title="More Details"
                    className="details-link"
                  >
                    <i className="bi bi-link-45deg"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
