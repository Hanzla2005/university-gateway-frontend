import { useState, useEffect } from "react";
import { ExternalLink, Calendar } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import convocationBanner from "@/assets/home/bg1.png";

const STORAGE_KEY = "kum_convocation_popup_dismissed_v1";
const FORM_URL = "https://forms.gle/qqbMMmdCaTJxUMhJ7";

export const ConvocationPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user has already seen/dismissed the popup
    const isDismissed = localStorage.getItem(STORAGE_KEY);
    if (!isDismissed) {
      // Small delay for smooth entrance after page loads
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 700);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsOpen(false);
  };

  const handleOpenForm = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsOpen(false);
    window.open(FORM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleDismiss()}>
      <DialogContent
        className="max-w-[95vw] sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0 overflow-hidden border border-border/50 shadow-2xl rounded-2xl bg-card [&>button]:z-20 [&>button]:text-white [&>button]:bg-black/60 [&>button]:hover:bg-black/90 [&>button]:rounded-full [&>button]:p-2 [&>button]:top-3 [&>button]:right-3 [&>button]:backdrop-blur-md [&>button]:transition-all [&>button]:shadow-lg"
      >
        <DialogTitle className="sr-only">
          2nd Convocation of Kohsar University Murree
        </DialogTitle>
        <DialogDescription className="sr-only">
          Registration is open until November 25 for the 2nd Convocation of Kohsar University Murree. Click to fill the registration form.
        </DialogDescription>

        {/* Convocation Poster / Banner */}
        <div
          className="relative w-full aspect-[16/9] bg-slate-900 group cursor-pointer overflow-hidden"
          onClick={handleOpenForm}
          title="Click to open Convocation Registration Form"
        >
          <img
            src={convocationBanner}
            alt="2nd Convocation of Kohsar University Murree"
            className="w-full h-full object-contain sm:object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />

          {/* Click to register overlay pill */}
          <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <span className="bg-primary/95 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full shadow-xl backdrop-blur-md flex items-center gap-2 border border-white/20">
              Click to Register Online
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="p-4 sm:p-5 bg-card flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border">
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-base sm:text-lg text-foreground font-semibold leading-tight">
              2nd Convocation • Kohsar University Murree
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Registrations are now open for graduating students.
            </p>
            <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Registration is open until November 25</span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleDismiss}
              className="w-full sm:w-auto text-xs sm:text-sm"
            >
              Close
            </Button>
            <Button
              type="button"
              onClick={handleOpenForm}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-medium text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <span>Fill Registration Form</span>
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConvocationPopup;
