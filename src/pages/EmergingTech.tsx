import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Brain, Lightbulb, Target, Rocket, CheckCircle } from "lucide-react";
import emergingTechImage from "@/assets/emerging-tech.jpg";

const EmergingTech = () => {
  const applications = [
    "Healthcare diagnostics and medical imaging analysis",
    "Autonomous vehicles and transportation systems",
    "Natural language processing for chatbots and virtual assistants",
    "Fraud detection in financial services",
    "Personalized recommendations in e-commerce and streaming",
    "Predictive maintenance in manufacturing",
    "Climate modeling and environmental research",
    "Cybersecurity threat detection and response",
  ];

  return (
    <Layout>
      <PageHeader
        title="Emerging Technology"
        subtitle="Exploring Artificial Intelligence and Machine Learning as the technology shaping our future"
      />

      <section className="content-section">
        {/* Hero Image */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
          <img
            src={emergingTechImage}
            alt="Artificial Intelligence and neural network visualization representing emerging technology"
            className="w-full h-64 md:h-96 object-cover"
          />
        </div>

        {/* Introduction */}
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">
            Artificial Intelligence & Machine Learning
          </h2>
          <div className="accent-line mx-auto"></div>
        </div>

        {/* What is AI/ML */}
        <div className="card-elevated mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Brain className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h3 className="heading-card mb-4">What is AI/ML?</h3>
              <p className="text-body mb-4">
                Artificial Intelligence (AI) is the simulation of human intelligence in machines 
                programmed to think and learn like humans. Machine Learning (ML), a subset of AI, 
                enables computers to learn and improve from experience without being explicitly 
                programmed. Together, these technologies represent one of the most transformative 
                forces in modern computing.
              </p>
              <p className="text-body">
                In 2024-2025, AI and ML have evolved beyond simple automation to include generative 
                AI models capable of creating text, images, code, and more. Technologies like large 
                language models (LLMs) are revolutionizing how we interact with computers and process 
                information at unprecedented scales.
              </p>
            </div>
          </div>
        </div>

        {/* How It's Used */}
        <div className="card-elevated mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Target className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h3 className="heading-card mb-4">How is AI/ML Used?</h3>
              <p className="text-body mb-6">
                AI and ML have applications across virtually every industry. From healthcare to 
                finance, transportation to entertainment, these technologies are transforming 
                how businesses operate and how we live our daily lives.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {applications.map((app) => (
                  <div key={app} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{app}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* How I'll Use It */}
          <div className="card-elevated">
            <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
              <Rocket className="h-8 w-8 text-accent" />
            </div>
            <h3 className="heading-card mb-4">How Will I Use AI/ML?</h3>
            <p className="text-body mb-4">
              As I pursue my career in technology, AI and ML will be integral to my work in 
              several ways:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Using AI-powered development tools to write more efficient code</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Implementing ML models for data analysis and predictions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Leveraging AI for cybersecurity threat detection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Developing intelligent automation solutions for businesses</span>
              </li>
            </ul>
          </div>

          {/* Fit with Career */}
          <div className="card-elevated">
            <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
              <Target className="h-8 w-8 text-accent" />
            </div>
            <h3 className="heading-card mb-4">Fit with My Education & Career</h3>
            <p className="text-body mb-4">
              AI/ML aligns perfectly with my Computer Information Technology education and 
              career goals:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Programming courses provide foundation for ML implementation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Networking knowledge enables understanding of AI infrastructure</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Cybersecurity skills enhanced by AI-powered security tools</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                <span>Companies like Microsoft, AWS, and Google heavily invest in AI</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Why It Interests Me */}
        <div className="card-elevated bg-primary text-primary-foreground">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary-foreground/10 rounded-lg">
              <Lightbulb className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-semibold mb-4">
                Why AI/ML Interests Me
              </h3>
              <p className="text-primary-foreground/90 leading-relaxed mb-4">
                Artificial Intelligence represents the frontier of human-computer interaction. 
                What excites me most about AI/ML is its potential to solve problems that were 
                previously thought impossible. From diagnosing diseases earlier than human doctors 
                to combating climate change through better modeling, AI has the power to improve 
                lives on a global scale.
              </p>
              <p className="text-primary-foreground/90 leading-relaxed mb-4">
                The rapid evolution of AI, especially with the emergence of generative AI in 
                2024-2025, means there's always something new to learn. As someone entering the 
                IT field, I see AI not as a threat to jobs, but as a powerful tool that will 
                augment human capabilities and create entirely new career opportunities.
              </p>
              <p className="text-primary-foreground/90 leading-relaxed">
                I'm particularly interested in the ethical implications of AI and how we can 
                develop these technologies responsibly. Being part of this transformative era 
                in technology is both exciting and humbling.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="mt-12 bg-muted rounded-xl p-8">
          <h3 className="heading-card mb-6 text-center">AI/ML Quick Facts (2024-2025)</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-heading font-bold text-primary">$200B+</p>
              <p className="text-muted-foreground text-sm">Global AI Market</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">40%</p>
              <p className="text-muted-foreground text-sm">Annual Growth Rate</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">97M</p>
              <p className="text-muted-foreground text-sm">New Jobs by 2025</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">#1</p>
              <p className="text-muted-foreground text-sm">In-Demand Tech Skill</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EmergingTech;
