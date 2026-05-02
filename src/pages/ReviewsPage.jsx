import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reviews from "@/components/Reviews";

export default function ReviewsPage() {
  return (
    <>
      <Header />

      <div className="pt-20 bg-muted/20 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 py-10 text-center">
          <h1 className="text-2xl sm:text-4xl font-bold mb-4">
            Patient Reviews
          </h1>
          <p className="text-muted-foreground text-sm sm:text-lg">
            See what our patients say about their experience
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-4 pb-16">
          <Reviews />
        </div>
      </div>

      <Footer />
    </>
  );
}