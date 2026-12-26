import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import ReportsCard from "./ReportsCard";
import { api } from '../../../../api/api'
import LoadingSpinner from '../../../../components/LoadingSpinner'

const REPORT_TYPES = [
  "All Types",
  "LAB_REPORT",
  "PATHOLOGY_REPORT",
  "DISCHARGE_SUMMARY",
  "ECG_REPORT",
  "CONSULTATION_NOTE",
  "PROCEDURE_REPORT",
  "VACCINAION_RECORD",
  "MENTAL_HEATH_REPORT",
  "RADIOLOGY_REPORT",
  "OTHER",
];


const Reports = () => {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All Types");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const controller = new AbortController();
    const fetchReports = async () => {
      try {
        setError(null);
        setLoading(true);
        const hasFilters = debouncedQuery || selectedType !== "All Types";
        console.log(selectedType)
        const response = hasFilters
          ? await api.post(
            "/medical-reports/search",
            {
              reportName: debouncedQuery || undefined,
              reportType: selectedType !== "All Types" ? selectedType : undefined,
            },
            { signal: controller.signal }
          )
          : await api.get("/medical-reports/getReports", {
            signal: controller.signal,
          });
        setReports(response?.data || []);
      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") return;
        setError(err.response?.data?.message || "Something went wrong, please refresh page.");
        setReports([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };
    fetchReports();
    return () => controller.abort();
  }, [debouncedQuery, selectedType]);

  return (
    <div className="h-full bg-bg p-4 sm:p-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-text">Reports</h2>
        <p className="text-text-muted font-medium text-xs sm:text-base mt-0.5">
          View, filter, and download your medical reports
        </p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >

        <div className="flex items-center w-full sm:flex-1 border-2 border-border rounded-2xl px-3.5 bg-transparent focus-within:border-primary transition-colors">
          <Search className="h-4 w-4 text-text-muted shrink-0" />
          <input
            className="w-full px-2.5 py-2.5 bg-transparent text-sm text-text placeholder:text-text-muted outline-none"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reports by name, doctor, or ID..."
          />
        </div>

        <select
          aria-label="Filter reports by type"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-3.5 py-2.5 border-2 rounded-2xl border-border outline-none bg-bg text-sm text-text focus:border-primary cursor-pointer"
        >
          {REPORT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        
        </select>

      </form>
      {loading &&
        <div className="mt-4 bg-surface border-2 border-border rounded-2xl p-10 flex items-center justify-center"><LoadingSpinner size="md" /></div>
      }
      {error &&
        <div className="mt-4 bg-surface border-2 border-border rounded-2xl p-8 text-center">
          <p className="text-sm text-danger">
            {error}
          </p>
        </div>}
      {!loading && !error && <ReportsCard reports={reports} />}
    </div>
  );
};

export default Reports;