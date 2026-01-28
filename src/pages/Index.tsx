import Header from "@/components/Header";
import NewsAnalyzer from "@/components/NewsAnalyzer";
import HowItWorks from "@/components/HowItWorks";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <NewsAnalyzer />
        <HowItWorks />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
