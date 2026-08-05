import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import HomeServices from "@/components/HomeServices";
import HomeTestimonials from "@/components/HomeTestimonials";
import HomeCTA from "@/components/HomeCTA";
import HomeStory from "@/components/HomeStory";
import HomeWhyUs from "@/components/HomeWhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <HomeStory />
      <HomeServices />
      <HomeWhyUs />
      <HomeTestimonials />
      <HomeCTA />
    </>
  );
}
