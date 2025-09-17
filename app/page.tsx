import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhatIsVeyra from "./components/WhatIsVeyra";
import WhyChooseUs from "./components/WhyChooseUs";
import Backbone from "./components/Backbone";
import Footer from "./components/Footer";
import ConnectDirectly from "./components/ConnectDirectly";

export default function page() {
  return (
    <div>
      <Header />
      <Hero />
      <WhatIsVeyra />
      <WhyChooseUs />
      <Backbone />
      <ConnectDirectly />
      <Footer />
    </div>
  );
}
