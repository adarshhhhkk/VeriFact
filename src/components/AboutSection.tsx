const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle ambient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-muted/30 rounded-full blur-[150px] animate-breathe" />
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
            Powered by AI
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            VeriFact uses advanced machine learning models to analyze content authenticity in real-time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
