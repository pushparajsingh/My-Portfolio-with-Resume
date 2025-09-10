import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// AOS imports
import AOS from "aos";
import "aos/dist/aos.css";

const PortfolioDetails = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // once:true → animate only once
  }, []);

  return (
    <>
      {/* Page Title */}
      <div className="page-title dark-background">
        <div className="container d-lg-flex justify-content-between align-items-center">
          <h1 className="mb-2 mb-lg-0">Portfolio Details</h1>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li className="current">Portfolio Details</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* End Page Title */}

      {/* Portfolio Details Section */}
      <section id="portfolio-details" className="portfolio-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {/* Left Side Slider */}
            <div className="col-lg-8">
              <div className="portfolio-details-slider">
                <Swiper
                  modules={[Pagination, Autoplay]}
                  loop={true}
                  speed={600}
                  autoplay={{ delay: 5000 }}
                  slidesPerView={"auto"}
                  pagination={{ clickable: true }}
                  className="align-items-center"
                >
                  <SwiperSlide>
                    <img src="/assets/img/portfolio/app-1.jpg" alt="App 1" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="/assets/img/portfolio/product-1.jpg" alt="Product 1" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="/assets/img/portfolio/branding-1.jpg" alt="Branding 1" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="/assets/img/portfolio/books-1.jpg" alt="Books 1" />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>

            {/* Right Side Info */}
            <div className="col-lg-4">
              <div className="portfolio-info" data-aos="fade-up" data-aos-delay="200">
                <h3>Project information</h3>
                <ul>
                  <li>
                    <strong>Category</strong>: Web design
                  </li>
                  <li>
                    <strong>Client</strong>: ASU Company
                  </li>
                  <li>
                    <strong>Project date</strong>: 01 March, 2020
                  </li>
                  <li>
                    <strong>Project URL</strong>:{" "}
                    <a href="https://www.example.com" target="_blank" rel="noreferrer">
                      www.example.com
                    </a>
                  </li>
                </ul>
              </div>
              <div className="portfolio-description" data-aos="fade-up" data-aos-delay="300">
                <h2>Exercitationem repudiandae officiis neque suscipit</h2>
                <p>
                  Autem ipsum nam porro corporis rerum. Quis eos dolorem eos itaque inventore
                  commodi labore quia quia. Exercitationem repudiandae officiis neque suscipit non
                  officia eaque itaque enim. Voluptatem officia accusantium nesciunt est omnis
                  tempora consectetur dignissimos. Sequi nulla at esse enim cum deserunt eius.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /Portfolio Details Section */}
    </>
  );
};

export default PortfolioDetails;