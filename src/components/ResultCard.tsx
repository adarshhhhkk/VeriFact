import VerdictBadge from "./VerdictBadge";
import ConfidenceBar from "./ConfidenceBar";

export interface AnalysisResult {
  verdict: "real" | "fake" | "uncertain";
  confidence: number;
  explanation: string;
  keyPoints?: string[];
}

interface ResultCardProps {
  result: AnalysisResult;
}

const ResultCard = ({ result }: ResultCardProps) => {
  return (
    <div className="surface-float rounded-3xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <VerdictBadge verdict={result.verdict} size="lg" />
        <div className="w-full sm:w-48">
          <ConfidenceBar confidence={result.confidence} verdict={result.verdict} />
        </div>
      </div>

      {/* Explanation */}
      <div className="mb-8">
        <h3 className="text-sm text-muted-foreground mb-3 uppercase tracking-wide">
          Analysis
        </h3>
        <p className="text-foreground leading-relaxed">
          {result.explanation}
        </p>
      </div>

      {/* Key Points */}
      {result.keyPoints && result.keyPoints.length > 0 && (
        <div>
          <h3 className="text-sm text-muted-foreground mb-4 uppercase tracking-wide">
            Key Points
          </h3>
          <div className="space-y-3">
            {result.keyPoints.map((point, index) => (
              <div 
                key={index}
                className="flex items-start gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 shrink-0" />
                <span className="text-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
