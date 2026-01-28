const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
      {/* Subtle ambient shapes — depth through blur */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-muted/40 rounded-full blur-[120px] animate-breathe" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-muted/30 rounded-full blur-[100px] animate-breathe" style={{ animationDelay: "3s" }} />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main content — Large type, intentional spacing */}
          <div className="text-center space-y-8">
            {/* Heading — Light weight, large scale */}
            <h1 
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-[0.95] animate-fade-in-up"
            >
              Verify content
              <br />
              <span className="text-muted-foreground">instantly</span>
            </h1>

            {/* Subheading — Restrained, supportive */}
            <p 
              className="text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              Paste text, upload an image, or enter a URL to analyze.
            </p>

            {/* CTA — Physical, confident */}
            <div 
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <a 
                href="#analyzer"
                className="px-8 py-4 text-base font-medium bg-foreground text-background rounded-2xl hover:bg-foreground/90 transition-all duration-300 press shadow-lg"
              >
                Start verifying
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
