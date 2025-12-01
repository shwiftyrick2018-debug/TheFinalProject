import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ArrowRight, BookOpen, Briefcase, Cpu, GraduationCap } from "lucide-react";
import profileImage from "@/assets/profile-placeholder.jpg";
const Index = () => {
  const quickLinks = [{
    icon: <GraduationCap className="h-6 w-6" />,
    title: "HCC Academics",
    path: "/academics-hcc",
    desc: "My degree program and courses"
  }, {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Beyond HCC",
    path: "/academics-beyond",
    desc: "Future university programs"
  }, {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Future Career",
    path: "/future-career",
    desc: "Career opportunities ahead"
  }, {
    icon: <Cpu className="h-6 w-6" />,
    title: "Emerging Tech",
    path: "/emerging-tech",
    desc: "Technology shaping our future"
  }];
  return <Layout>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 text-center md:text-left">
              <h1 className="heading-display text-primary-foreground mb-6 animate-fade-in">
                Welcome! I'm <br />
                <span className="text-accent">Esteban Aguilar</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 mb-8 animate-slide-up">
                Hello! I'm a Computer Science Engineering student at Hillsborough Community College, 
                passionate about building the future through technology. This portfolio showcases 
                my academic journey, career aspirations, and interest in emerging technologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-slide-up">
                <Link to="/academics-hcc" className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Explore My Journey
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/future-career" className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 px-6 py-3 rounded-lg font-medium hover:bg-primary-foreground/20 transition-colors">
                  View Career Goals
                </Link>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center animate-fade-in">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-accent shadow-2xl">
                  <img alt="Esteban Aguilar - Computer Science Engineering Student" className="w-full h-full object-cover" src="/uploads/be8ac4a7-5449-48ad-8fa2-6685120d2023.jpg" />
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="content-section">
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Explore My Portfolio</h2>
          <div className="accent-line mx-auto"></div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => <Link key={link.path} to={link.path} className="card-elevated group hover:-translate-y-2 transition-all duration-300" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <div className="text-accent mb-4 group-hover:scale-110 transition-transform">
                {link.icon}
              </div>
              <h3 className="heading-card mb-2">{link.title}</h3>
              <p className="text-muted-foreground text-sm">{link.desc}</p>
              <div className="mt-4 flex items-center text-primary font-medium text-sm group-hover:gap-2 transition-all">
                Learn More <ArrowRight className="h-4 w-4 ml-1" />
              </div>
            </Link>)}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-muted py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-section mb-6">About This Project</h2>
            <p className="text-body mb-6">
              This portfolio website was created as my final project for my Computer Science course 
              at Hillsborough Community College (2024-2025). It represents my research into the Computer 
              Science Engineering field, including academic pathways, career opportunities, and 
              emerging technologies that will shape our digital future.
            </p>
            <p className="text-body">
              Through this project, I've gained valuable insights into web design principles, 
              academic planning, and career preparation in the technology industry.
            </p>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Index;