import Header from "@/components/Header";
import AboutDoctor from "@/components/AboutDoctor";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <div className="pt-20">
        <AboutDoctor />
      </div>
      <Footer />
    </>
  );
}