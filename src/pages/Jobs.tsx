import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Briefcase } from "lucide-react";

const Jobs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHeader
        title="Jobs & Career Opportunities"
        subtitle="Join Kohsar University Murree"
      />
      <div className="flex-1">
        <div className="container-main px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="flex flex-col items-center justify-center min-h-72 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
              <Briefcase className="h-8 w-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-3">
              No Current Vacancies
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              There are currently no active job openings at Kohsar University Murree. Please check back later for future career announcements.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Jobs;
