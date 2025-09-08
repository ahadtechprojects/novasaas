import Hero from "./Hero";
import Features from "./Features";
import Pricing from "./Pricing";
import Testimonials from "./Testimonials";

export default function Landing({ onGo }) {
  return (
    <>
      <Hero onGo={onGo} />
      <Features />
      <Pricing onGo={onGo} />
      <Testimonials />
    </>
  );
}
