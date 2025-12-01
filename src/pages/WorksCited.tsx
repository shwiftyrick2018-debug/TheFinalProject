import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { ExternalLink, BookOpen } from "lucide-react";

const WorksCited = () => {
  const citations = [
    {
      category: "HCC Academic Programs",
      sources: [
        {
          title: "Computer Science Engineering Transfer Program",
          source: "Hillsborough Community College",
          url: "https://www.hccfl.edu/",
          accessed: "November 2024",
        },
      ],
    },
    {
      category: "University Programs",
      sources: [
        {
          title: "Department of Computer Science and Engineering",
          source: "University of South Florida",
          url: "https://www.usf.edu/engineering/cse/",
          accessed: "November 2024",
        },
        {
          title: "Computer Engineering Program",
          source: "University of Central Florida",
          url: "https://www.ucf.edu/",
          accessed: "November 2024",
        },
        {
          title: "Computer Science Department",
          source: "Florida State University",
          url: "https://www.cs.fsu.edu/",
          accessed: "November 2024",
        },
      ],
    },
    {
      category: "Career Information",
      sources: [
        {
          title: "Software Developers, Quality Assurance Analysts, and Testers",
          source: "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook",
          url: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
          accessed: "November 2024",
        },
        {
          title: "Computer Hardware Engineers",
          source: "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook",
          url: "https://www.bls.gov/ooh/architecture-and-engineering/computer-hardware-engineers.htm",
          accessed: "November 2024",
        },
        {
          title: "Computer and Information Research Scientists",
          source: "U.S. Bureau of Labor Statistics, Occupational Outlook Handbook",
          url: "https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm",
          accessed: "November 2024",
        },
        {
          title: "Computer and Information Technology Careers",
          source: "Ferguson's Career Guidance Center",
          url: "https://www.fergusons.com/",
          accessed: "November 2024",
        },
      ],
    },
    {
      category: "Company Information",
      sources: [
        {
          title: "Google Careers - Software Engineering",
          source: "Google LLC",
          url: "https://careers.google.com/",
          accessed: "November 2024",
        },
        {
          title: "Apple Careers - Engineering",
          source: "Apple Inc.",
          url: "https://www.apple.com/careers/",
          accessed: "November 2024",
        },
        {
          title: "NVIDIA Careers - Machine Learning",
          source: "NVIDIA Corporation",
          url: "https://www.nvidia.com/en-us/about-nvidia/careers/",
          accessed: "November 2024",
        },
      ],
    },
    {
      category: "Emerging Technology",
      sources: [
        {
          title: "Artificial Intelligence",
          source: "IBM Cloud Learn Hub",
          url: "https://www.ibm.com/cloud/learn/what-is-artificial-intelligence",
          accessed: "November 2024",
        },
        {
          title: "Machine Learning: What It Is and Why It Matters",
          source: "SAS Institute",
          url: "https://www.sas.com/en_us/insights/analytics/machine-learning.html",
          accessed: "November 2024",
        },
        {
          title: "The Future of Jobs Report 2023",
          source: "World Economic Forum",
          url: "https://www.weforum.org/reports/the-future-of-jobs-report-2023/",
          accessed: "November 2024",
        },
        {
          title: "Investigating Technologies eBook - Emerging Technologies",
          source: "Course Textbook",
          url: "#",
          accessed: "Fall 2024",
        },
      ],
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Works Cited"
        subtitle="References and sources used in the research for this portfolio website"
      />

      <section className="content-section">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8 p-4 bg-muted rounded-lg">
            <BookOpen className="h-6 w-6 text-primary" />
            <p className="text-muted-foreground">
              All sources were accessed during the Fall 2024 semester. URLs are provided for 
              reference and verification.
            </p>
          </div>

          <div className="space-y-10">
            {citations.map((section) => (
              <div key={section.category}>
                <h2 className="heading-section text-xl mb-6 pb-2 border-b border-border">
                  {section.category}
                </h2>
                <div className="space-y-4">
                  {section.sources.map((source, index) => (
                    <div
                      key={index}
                      className="p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors"
                    >
                      <p className="text-foreground mb-2">
                        <span className="font-semibold">"{source.title}."</span>{" "}
                        <em>{source.source}</em>, {source.accessed}.
                      </p>
                      {source.url !== "#" && (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary text-sm hover:underline"
                        >
                          {source.url}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Citation Format Note */}
          <div className="mt-12 p-6 bg-primary/5 rounded-xl border border-primary/10">
            <h3 className="heading-card mb-3">Citation Format</h3>
            <p className="text-body">
              Sources are cited following a modified MLA format suitable for web-based resources. 
              All research was conducted for academic purposes as part of the Computer Science 
              final project at Hillsborough Community College, 2024-2025 academic year.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WorksCited;
