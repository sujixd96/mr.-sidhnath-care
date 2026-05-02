import Header from "@/components/Header";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <div className="pt-20">
        <Services />
      </div>
      <Footer />
    </>
  );
}