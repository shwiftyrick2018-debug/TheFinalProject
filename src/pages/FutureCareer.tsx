import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Building2, DollarSign, TrendingUp, Users } from "lucide-react";
import careerImage from "@/assets/career-office.jpg";

const FutureCareer = () => {
  const careers = [
    {
      title: "Software Engineer",
      company: "Google LLC",
      salary: "$95,000 - $180,000+",
      growth: "25% (Much faster than average)",
      description:
        "Software engineers at Google design, develop, and maintain large-scale software systems that serve billions of users worldwide. From search algorithms to cloud infrastructure, engineers work on cutting-edge technology that shapes how people interact with information. The role combines creative problem-solving with technical excellence.",
      duties: [
        "Design and implement scalable software solutions using languages like Python, Java, or Go",
        "Collaborate with cross-functional teams including product managers and UX designers",
        "Write clean, efficient, and well-documented code following best practices",
        "Participate in code reviews and mentor junior engineers",
        "Debug complex issues and optimize system performance",
      ],
      skills: ["Data Structures & Algorithms", "System Design", "Version Control", "Cloud Computing"],
    },
    {
      title: "Computer Systems Engineer",
      company: "Apple Inc.",
      salary: "$90,000 - $160,000",
      growth: "5% (As fast as average)",
      description:
        "Computer systems engineers at Apple work on the hardware-software integration that makes Apple products legendary. This role involves designing computer systems, optimizing performance, and ensuring seamless user experiences across devices. Engineers contribute to products used by millions, from iPhones to Mac computers.",
      duties: [
        "Design and develop computer systems and hardware-software interfaces",
        "Analyze system requirements and architect efficient solutions",
        "Optimize system performance and troubleshoot hardware-software issues",
        "Collaborate with hardware teams to integrate software components",
        "Create technical documentation and specifications",
      ],
      skills: ["Hardware Architecture", "Operating Systems", "Embedded Systems", "Performance Optimization"],
    },
    {
      title: "Machine Learning Engineer",
      company: "NVIDIA Corporation",
      salary: "$110,000 - $200,000+",
      growth: "35% (Much faster than average)",
      description:
        "Machine learning engineers at NVIDIA develop AI systems that power everything from autonomous vehicles to healthcare diagnostics. NVIDIA's GPUs are the backbone of modern AI, and ML engineers help push the boundaries of what's possible with deep learning and neural networks. This cutting-edge role combines computer science with applied mathematics.",
      duties: [
        "Develop and deploy machine learning models for production environments",
        "Design neural network architectures for computer vision and NLP applications",
        "Optimize ML algorithms for GPU acceleration and parallel computing",
        "Collaborate with research teams to implement state-of-the-art techniques",
        "Build data pipelines and training infrastructure",
      ],
      skills: ["Deep Learning", "Python/PyTorch/TensorFlow", "GPU Computing", "Mathematics & Statistics"],
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Future Career"
        subtitle="Exploring career opportunities in Computer Science Engineering for 2024-2025 and beyond"
      />

      <section className="content-section">
        {/* Image Section */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
          <img
            src={careerImage}
            alt="Modern tech office workspace representing future career environment"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Career Opportunities</h2>
          <div className="accent-line mx-auto"></div>
          <p className="text-body mt-4 max-w-2xl mx-auto">
            Based on my education in Computer Science Engineering, here are three positions 
            at leading tech companies that align with my skills and career aspirations.
          </p>
        </div>

        <div className="space-y-8">
          {careers.map((career, index) => (
            <article key={career.title} className="card-elevated">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Header Section */}
                <div className="lg:col-span-1">
                  <div className="bg-primary rounded-lg p-6 text-primary-foreground h-full">
                    <h3 className="font-heading text-2xl font-bold mb-2">{career.title}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <Building2 className="h-4 w-4" />
                      <span>{career.company}</span>
                    </div>
                    
                    <div className="space-y-3 mt-6">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <div>
                          <p className="text-xs text-primary-foreground/70">Salary Range</p>
                          <p className="font-semibold">{career.salary}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        <div>
                          <p className="text-xs text-primary-foreground/70">Job Growth</p>
                          <p className="font-semibold">{career.growth}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="lg:col-span-2">
                  <p className="text-body mb-6">{career.description}</p>

                  <h4 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-accent" />
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2 mb-6">
                    {career.duties.map((duty, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                        {duty}
                      </li>
                    ))}
                  </ul>

                  <h4 className="font-heading font-semibold text-foreground mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {career.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Industry Stats */}
        <div className="mt-12 bg-primary/5 rounded-xl p-8 border border-primary/10">
          <h3 className="heading-card mb-6 text-center">CS Engineering Industry Statistics (2024-2025)</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-heading font-bold text-primary">4.5M</p>
              <p className="text-muted-foreground text-sm">Tech Jobs in the U.S.</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">25%</p>
              <p className="text-muted-foreground text-sm">Projected Growth</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">$120K</p>
              <p className="text-muted-foreground text-sm">Median Salary</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">High</p>
              <p className="text-muted-foreground text-sm">Job Security</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FutureCareer;
