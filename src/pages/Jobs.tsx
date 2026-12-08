import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import {
  Briefcase,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import treasurerAdPdf from "@/assets/pdfs/Treasurer Advertisment.pdf";

const Jobs = () => {
  const handlePdfView = (pdfPath: string) => {
    window.open(pdfPath, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHeader
        title="Jobs & Career Opportunities"
        subtitle="Join Kohsar University Murree"
      />
      <div className="flex-1">
        <div className="container-main px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          {/* Page Intro */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-primary/10 text-primary flex items-center justify-center">
                <Briefcase className="h-5 w-5" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">
                Active Career Opportunities
              </h1>
            </div>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-3xl">
              Applications are invited from qualified professionals for the following position at Kohsar University Murree. Review the official advertisement below and submit your application before the closing date.
            </p>
          </div>

          {/* Treasurer Advertisement Card */}
          <div className="bg-card border border-border shadow-md mb-12">
            {/* Header Bar */}
            <div className="p-5 sm:p-6 border-b border-border bg-primary/5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">
                    Applications Open
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-primary/10 text-primary">
                    BS-20
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    Situations Vacant • Statutory Position
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif text-foreground font-bold">
                  Treasurer (BS-20)
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  01 Post • Three (03) Years Contract (Non-Extendable)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handlePdfView(treasurerAdPdf)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Advertisement</span>
                </button>
                <a
                  href={treasurerAdPdf}
                  download="Treasurer Advertisment.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-primary/30 text-primary text-xs sm:text-sm font-medium hover:bg-primary/5 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

            {/* Key Information Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 sm:p-6 border-b border-border bg-background/50">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    Position &amp; Scale
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">
                    Treasurer (BS-20) — 01 Post
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    Appointment Mode
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">
                    3 Years Contract (Non-Extendable)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    Age &amp; Domicile
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">
                    40–50 Years • Punjab Domicile
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-amber-500/15 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    Last Date to Apply
                  </p>
                  <p className="text-sm font-semibold text-foreground mt-0.5">
                    December 15, 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Advertisement PDF Preview */}
            <div className="p-4 sm:p-6 bg-muted/20">
              <div className="w-full h-[520px] sm:h-[680px] border border-border bg-white shadow-sm overflow-hidden">
                <iframe
                  src={`${treasurerAdPdf}#view=FitH`}
                  title="Treasurer (BS-20) Official Advertisement"
                  className="w-full h-full"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-3 flex flex-wrap items-center justify-center gap-1.5 text-center">
                <ExternalLink className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>
                  On mobile or if the preview does not load, click{" "}
                  <button
                    type="button"
                    onClick={() => handlePdfView(treasurerAdPdf)}
                    className="font-semibold text-primary hover:underline"
                  >
                    View Advertisement
                  </button>{" "}
                  or{" "}
                  <a
                    href={treasurerAdPdf}
                    download="Treasurer Advertisment.pdf"
                    className="font-semibold text-primary hover:underline"
                  >
                    Download PDF
                  </a>
                  .
                </span>
              </p>
            </div>

            {/* Submission Instructions */}
            <div className="p-5 sm:p-6 bg-primary/5 border-t border-border">
              <h3 className="text-base sm:text-lg font-serif font-bold text-foreground mb-3">
                Submission Guidelines
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                <li>
                  Submit three duly bound copies of the application dossier along with attested degrees/transcripts, experience certificates, CNIC, Punjab domicile, two passport-size photographs, detailed CV, and an original non-refundable pay order/bank draft of Rs. 3,000/- in favor of Treasurer, Kohsar University, Murree.
                </li>
                <li>
                  Applications must be sent through Post/Courier service only (by-hand submission is not entertained) with the post name clearly written on the top right corner of the envelope.
                </li>
              </ul>

              <div className="mt-4 pt-4 border-t border-border/70 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  Registrar&apos;s Office, Admin Block, Kashmir Point, Kohsar University Murree
                </span>
                <a
                  href="mailto:drhr@kum.edu"
                  className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  drhr@kum.edu
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  051-9269251
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Jobs;
