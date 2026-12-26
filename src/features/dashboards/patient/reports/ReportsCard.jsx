import { Download, Eye, FileText } from "lucide-react"
import { formatFullDateTime } from "../../../../utils/formatDate";
const ReportsCard = ({ reports = [] }) => {

    const fetchReportBlob = async (reportUrl) => {
    const response = await fetch(reportUrl);
    if (!response.ok) {
        throw new Error(`Failed to fetch report: ${response.status}`);
    }

    const data = await response.blob();
    const contentType =
        !data.type || data.type === "application/octet-stream"
            ? "application/pdf"
            : data.type;

    return new Blob([data], { type: contentType });
};

    const handleView = async (reportUrl) => {
        try {
            const blob = await fetchReportBlob(reportUrl);
            const url = window.URL.createObjectURL(blob);

            window.open(url, "_blank", "noopener,noreferrer");
            setTimeout(() => window.URL.revokeObjectURL(url), 10000);
        } catch (error) {
            console.error("View failed:", error);
        }
    };

    const handleDownload = async (reportUrl, reportName) => {
        try {
            const blob = await fetchReportBlob(reportUrl);
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = reportName.includes(".")
                ? reportName
                : `${reportName}.pdf`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
        }
    };

    if (reports.length === 0) {
        return (
            <div className="mt-4 bg-surface border-2 border-border rounded-2xl p-8 text-center">
                <p className="text-sm font-medium text-text-muted">
                    No medical reports found matching your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="mt-4 bg-surface border-2 border-border rounded-2xl divide-y divide-border overflow-hidden">
            {reports.map((report) => (
                <div
                    key={report.id}
                    className="flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-3 p-3.5 sm:p-4 hover:bg-bg/50 transition-colors"
                >
                    <div className="flex items-start sm:items-center gap-3 lg:col-span-5 min-w-0">
                        <div className="p-2 bg-primary/10 text-primary rounded-xl shrink-0">
                            <FileText className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col gap-1 min-w-0">
                            <span
                                title={report.reportName}
                                className="text-text font-bold text-sm truncate"
                            >
                                {report.reportName}
                            </span>
                            <span className="text-[0.65rem] bg-primary/15 px-2.5 py-0.5 rounded-full text-primary font-semibold uppercase  w-fit">
                                {report.reportType}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between lg:grid lg:grid-cols-2 lg:col-span-4 gap-2 text-xs pl-11 lg:pl-0">
                        <div className="flex flex-col">
                            <span className="text-text-muted">Uploaded by:</span>
                            <span className="text-text font-semibold">{report.uploadedBy}</span>
                        </div>
                        <span className="text-text-muted font-medium whitespace-nowrap">
                            {formatFullDateTime(report.uploadedDate)}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 justify-end lg:col-span-3 pl-11 lg:pl-0">
                        <button
                            type="button"
                            onClick={() => handleView(report.url)}
                            className="flex-1 sm:flex-initial flex flex-col items-center justify-center bg-primary/10 hover:bg-primary text-primary hover:text-white px-4 py-1.5 rounded-xl text-xs font-medium transition active:scale-95 cursor-pointer"
                        >
                            <Eye className="h-4 w-4 mb-0.5" />
                            <span>View</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleDownload(report.url, report.reportName)}
                            className="flex-1 sm:flex-initial flex flex-col items-center justify-center bg-primary/10 hover:bg-primary text-primary hover:text-white px-3.5 py-1.5 rounded-xl text-xs font-medium transition active:scale-95 cursor-pointer"
                        >
                            <Download className="h-4 w-4 mb-0.5" />
                            <span>Download</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ReportsCard
