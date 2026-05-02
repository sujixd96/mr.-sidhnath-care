import Header from "@/components/Header";
import ContactLocation from "@/components/ContactLocation";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />
      <div className="pt-20">
        <ContactLocation />
      </div>
      <Footer />
    </>
  );
}