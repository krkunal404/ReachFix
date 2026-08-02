import { useNavigate } from "react-router-dom";
import ResultsDashboard from "../components/ResultsDashboard";
import { results, resultSummary } from "../data/mockData";

export default function ResultsPage() {
  const navigate = useNavigate();

  return (
    <ResultsDashboard
      results={results}
      summary={resultSummary}
      onRetryFailed={() => navigate("/retry-failed")}
      onDownloadFailures={() => navigate("/failure-report")}
    />
  );
}
