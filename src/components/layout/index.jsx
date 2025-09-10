import React from "react";
import Header from "../header";
import Footer from "../footer";

const index = ({children}) => {
  return (
    <>
      <Header />
      <main className="main">{children}</main>
      <Footer />
    </>
  );
};

export default index;
