const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Input content",
      description: "Paste text, upload an image, or enter a URL.",
    },
    {
      number: "02",
      title: "AI analysis",
      description: "Advanced models analyze the content for authenticity.",
    },
    {
      number: "03",
      title: "Get results",
      description: "Receive a verdict with confidence score and explanation.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            How it works
          </h2>
        </div>

        {/* Steps — Clean timeline */}
        <div className="max-w-2xl mx-auto">
          <div className="space-y-0">
            {steps.map((step, index) => (
              <div 
                key={step.number} 
                className="relative flex gap-8 pb-12 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-[23px] top-12 w-px h-full bg-border" />
                )}
                
                {/* Number */}
                <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-display text-sm shrink-0">
                  {step.number}
                </div>
                
                {/* Content */}
                <div className="pt-2">
                  <h3 className="text-xl text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
