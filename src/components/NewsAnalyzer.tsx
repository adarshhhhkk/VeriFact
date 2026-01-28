import { useState } from "react";
import { FileText, Image, Link2, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import ImageUpload from "./ImageUpload";
import ResultCard, { AnalysisResult } from "./ResultCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const NewsAnalyzer = () => {
  const [activeTab, setActiveTab] = useState("text");
  const [textInput, setTextInput] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeContent = async (content: string, type: string): Promise<AnalysisResult> => {
    const { data, error } = await supabase.functions.invoke("analyze-content", {
      body: { content, type },
    });

    if (error) {
      throw new Error(error.message || "Analysis failed");
    }

    if (data.error) {
      throw new Error(data.error);
    }

    return {
      verdict: data.verdict,
      confidence: data.confidence,
      explanation: data.explanation,
      keyPoints: data.keyPoints,
    };
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setResult(null);

    try {
      let content = "";
      let type = "";

      switch (activeTab) {
        case "text":
          content = textInput;
          type = "text";
          break;
        case "image":
          if (selectedImage) {
            // For images, we'll read the file and convert to base64
            const reader = new FileReader();
            content = await new Promise((resolve) => {
              reader.onload = () => resolve(reader.result as string);
              reader.readAsDataURL(selectedImage);
            });
            type = "image";
          }
          break;
        case "url":
          content = urlInput;
          type = "url";
          break;
      }

      const analysisResult = await analyzeContent(content, type);
      setResult(analysisResult);
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        variant: "destructive",
        title: "Analysis failed",
        description: error instanceof Error ? error.message : "Please try again",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const canAnalyze = () => {
    switch (activeTab) {
      case "text":
        return textInput.trim().length > 20;
      case "image":
        return selectedImage !== null;
      case "url":
        return urlInput.trim().length > 0 && urlInput.includes(".");
      default:
        return false;
    }
  };

  const tabItems = [
    { value: "text", label: "Text", icon: FileText },
    { value: "image", label: "Image", icon: Image },
    { value: "url", label: "URL", icon: Link2 },
  ];

  return (
    <section id="analyzer" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto">
          {/* Section Header — Minimal */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
              Verify content
            </h2>
            <p className="text-muted-foreground text-lg">
              Paste text, upload an image, or enter a URL
            </p>
          </div>

          {/* Analyzer — Clean, spatial */}
          <div className="surface-float rounded-3xl p-6 sm:p-8 animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Tab List — Subtle, physical */}
              <TabsList className="grid w-full grid-cols-3 h-12 p-1 bg-secondary rounded-xl mb-8">
                {tabItems.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex items-center justify-center gap-2 rounded-lg text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-300"
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Text Input */}
              <TabsContent value="text" className="mt-0">
                <div className="space-y-3">
                  <Textarea
                    placeholder="Paste the news article or text you want to verify..."
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    className="min-h-[200px] resize-none bg-secondary/50 border-0 rounded-2xl text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-border"
                  />
                  <p className="text-xs text-muted-foreground">
                    {textInput.length} characters · Minimum 20 required
                  </p>
                </div>
              </TabsContent>

              {/* Image Input */}
              <TabsContent value="image" className="mt-0">
                <ImageUpload
                  onImageSelect={setSelectedImage}
                  selectedImage={selectedImage}
                />
              </TabsContent>

              {/* URL Input */}
              <TabsContent value="url" className="mt-0">
                <div className="space-y-3">
                  <Input
                    type="url"
                    placeholder="https://example.com/article"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="h-14 bg-secondary/50 border-0 rounded-2xl text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-border"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter a direct link to the article
                  </p>
                </div>
              </TabsContent>

              {/* Analyze Button — Physical, confident */}
              <button
                onClick={handleAnalyze}
                disabled={!canAnalyze() || isAnalyzing}
                className="w-full mt-8 h-14 text-base font-medium bg-foreground text-background rounded-2xl hover:bg-foreground/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 press flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <span>Analyze content</span>
                )}
              </button>
            </Tabs>

            {/* Loading State — Calm, reassuring */}
            {isAnalyzing && (
              <div className="mt-8 p-8 rounded-2xl bg-secondary/50 animate-fade-in">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-12 h-12 rounded-full border-2 border-muted-foreground/20 border-t-foreground animate-spin" />
                  <div className="text-center">
                    <p className="text-foreground mb-2">Analyzing content</p>
                    <p className="text-sm text-muted-foreground">
                      Running AI-powered verification
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results */}
          {result && !isAnalyzing && (
            <div className="mt-8 animate-slide-up">
              <ResultCard result={result} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsAnalyzer;
