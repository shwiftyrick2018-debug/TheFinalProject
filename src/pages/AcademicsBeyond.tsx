import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { MapPin, Calendar, ExternalLink } from "lucide-react";
import campusImage from "@/assets/campus-image.jpg";

const AcademicsBeyond = () => {
  const programs = [
    {
      school: "University of South Florida",
      program: "Bachelor of Science in Computer Science",
      location: "Tampa, FL",
      duration: "4 Years (2 additional after transfer)",
      description:
        "The University of South Florida's Computer Science program offers a comprehensive curriculum covering algorithms, data structures, software engineering, and artificial intelligence. USF is a top-tier research university with strong industry partnerships in the Tampa Bay tech corridor. Students benefit from research opportunities, internship programs, and a vibrant campus community.",
      highlights: ["ABET Accredited", "Research University", "Tampa Bay Tech Hub", "Strong Industry Ties"],
      website: "https://www.usf.edu/engineering/cse/",
    },
    {
      school: "University of Central Florida",
      program: "Bachelor of Science in Computer Engineering",
      location: "Orlando, FL",
      duration: "4 Years (2 additional after transfer)",
      description:
        "UCF's Computer Engineering program combines hardware and software engineering to prepare students for careers in embedded systems, computer architecture, and software development. Located in Orlando's tech corridor near simulation and defense industries, UCF offers excellent job placement and networking opportunities for engineering students.",
      highlights: ["Top Engineering School", "Simulation & Training Hub", "Career Services", "Co-op Programs"],
      website: "https://www.ucf.edu/",
    },
    {
      school: "Florida State University",
      program: "Bachelor of Science in Computer Science",
      location: "Tallahassee, FL",
      duration: "4 Years (2 additional after transfer)",
      description:
        "Florida State University's Computer Science program emphasizes both theoretical foundations and practical skills. The program covers cybersecurity, machine learning, and software engineering. FSU provides a strong academic environment with smaller class sizes compared to larger research universities, allowing for more personalized instruction.",
      highlights: ["Strong Academics", "Cybersecurity Focus", "Research Opportunities", "Affordable Tuition"],
      website: "https://www.cs.fsu.edu/",
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Academics Beyond HCC"
        subtitle="Exploring bachelor's degree programs to continue my Computer Science Engineering education"
      />

      <section className="content-section">
        {/* Image Section */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
          <img
            src={campusImage}
            alt="University campus representing continued education opportunities"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Transfer Programs</h2>
          <div className="accent-line mx-auto"></div>
          <p className="text-body mt-4 max-w-2xl mx-auto">
            After completing my A.A. at Hillsborough Community College, I plan to transfer to a 
            four-year Florida university to earn a bachelor's degree in Computer Science or 
            Computer Engineering. Here are three programs I've researched for 2024-2025.
          </p>
        </div>

        <div className="space-y-8">
          {programs.map((program, index) => (
            <article
              key={program.school}
              className="card-elevated"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="lg:w-1/4">
                  <div className="bg-primary/10 rounded-lg p-6 text-center">
                    <span className="text-5xl font-heading font-bold text-primary">
                      {index + 1}
                    </span>
                    <p className="text-sm text-muted-foreground mt-2">Option</p>
                  </div>
                </div>
                
                <div className="lg:w-3/4">
                  <h3 className="heading-card text-primary mb-1">{program.school}</h3>
                  <p className="text-lg font-semibold text-foreground mb-4">{program.program}</p>
                  
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {program.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {program.duration}
                    </span>
                  </div>

                  <p className="text-body mb-6">{program.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {program.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 bg-accent/10 text-accent-foreground rounded-full text-sm font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <a
                    href={program.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
                  >
                    Visit Website <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Transfer Tips */}
        <div className="mt-12 bg-muted rounded-xl p-8">
          <h3 className="heading-card mb-4">Transfer Planning Tips</h3>
          <ul className="space-y-3 text-body">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
              <span>Maintain a strong GPA (3.0+) to qualify for competitive transfer programs</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
              <span>Use Florida's 2+2 articulation agreements for seamless credit transfer</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
              <span>Apply for Bright Futures and other Florida scholarships early</span>
            </li>
          </ul>
        </div>
      </section>
    </Layout>
  );
};

export default AcademicsBeyond;
