import React from "react";
import About from "./about";
import Stats from "./stats";
import Hero from "./hero";
import Skills from "./skills";
import Resume from "./resume";
import Portfolio from "./portfolio";
import Testimonials from "./testimonials";
import Contact from "./contact";
import Services from "./services";

const index = () => {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <Skills />
      <Resume />
      <Portfolio />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
};

export default index;
