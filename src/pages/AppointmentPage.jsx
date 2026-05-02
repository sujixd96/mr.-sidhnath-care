import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppointmentForm from "@/components/AppointmentForm";

export default function AppointmentPage() {
  return (
    <>
      <Header />

      <div className="pt-20 min-h-screen bg-muted/20">

        {/* HERO */}
        <div className="max-w-4xl mx-auto px-4 py-10 text-center">
          <h1 className="text-2xl sm:text-4xl font-bold mb-4">
            Book Your Appointment
          </h1>
          <p className="text-muted-foreground text-sm sm:text-lg">
            Schedule a consultation with Dr. Sidhnath Singh for expert cardiac care
          </p>
        </div>

        {/* FORM */}
        <div className="max-w-3xl mx-auto px-4 pb-16">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
            <AppointmentForm />
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}