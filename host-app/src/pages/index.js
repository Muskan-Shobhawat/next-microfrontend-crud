import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className="flex-1">
        <iframe
          src="http://localhost:3000"
          className="w-full h-[80vh] border-none"
          title="Remote App"
        />
      </div>

      <Footer />
    </div>
  );
}
