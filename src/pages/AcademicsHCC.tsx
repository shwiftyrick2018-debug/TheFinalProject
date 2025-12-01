import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import InfoCard from "@/components/InfoCard";
import { Award, BookOpen, CheckCircle } from "lucide-react";
import campusImage from "@/assets/campus-image.jpg";
const AcademicsHCC = () => {
  const courses = [{
    code: "COP 1000",
    name: "Introduction to Programming",
    desc: "Foundational programming concepts and logic"
  }, {
    code: "COP 1220",
    name: "Introduction to Programming in C",
    desc: "Programming fundamentals using the C language"
  }, {
    code: "COP 2220",
    name: "Programming in C",
    desc: "Advanced C programming and data structures"
  }, {
    code: "COP 2800",
    name: "Programming in Java",
    desc: "Object-oriented programming with Java"
  }, {
    code: "CGS 1100",
    name: "Computer Applications",
    desc: "Microsoft Office and business applications"
  }, {
    code: "CIS 2321",
    name: "Information Systems Analysis",
    desc: "Systems analysis and design methodologies"
  }, {
    code: "CTS 1305",
    name: "Network Essentials",
    desc: "Networking fundamentals and protocols"
  }, {
    code: "MAC 1105",
    name: "College Algebra",
    desc: "Mathematical foundations for engineering"
  }, {
    code: "MAC 1114",
    name: "Trigonometry",
    desc: "Trigonometric functions and applications"
  }, {
    code: "PHY 2048",
    name: "Physics I with Calculus",
    desc: "Mechanics, waves, and thermodynamics"
  }];
  return <Layout>
      <PageHeader title="Academics at HCC" subtitle="My academic path in Computer Science Engineering at Hillsborough Community College" />

      <section className="content-section">
        {/* Image Section */}
        <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
          <img src={campusImage} alt="Hillsborough Community College campus representing academic journey" className="w-full h-64 md:h-80 object-cover" />
        </div>

        {/* Major & Degree */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <InfoCard title="Chosen Major" icon={<BookOpen className="h-8 w-8" />}>
            <p className="font-semibold text-foreground text-lg mb-2">
              Computer Science Engineering
            </p>
            <p>
              Computer Science Engineering combines computer science with electrical engineering to help students learn to develop computer hardware and software. This major prepares students for careers in software development, systems engineering, and tech invention.
            </p>
          </InfoCard>

          <InfoCard title="Degree / Certificate" icon={<Award className="h-8 w-8" />}>
            <p className="font-semibold text-foreground text-lg mb-2">
              Associate in Arts (A.A.) - Engineering Transfer
            </p>
            <p>
              The A.A. in Engineering Transfer at HCC provides the foundational coursework 
              needed to transfer to a four-year university and complete a Bachelor of Science 
              in Computer Science or Computer Engineering.
            </p>
          </InfoCard>
        </div>

        {/* Course List */}
        <div>
          <div className="text-center mb-8">
            <h2 className="heading-section mb-4">Program Courses</h2>
            <div className="accent-line mx-auto"></div>
            <p className="text-body mt-4 max-w-2xl mx-auto">
              The following courses are part of my Computer Science Engineering program at 
              Hillsborough Community College, building a strong foundation for transfer.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {courses.map((course, index) => <div key={course.code} className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">
                    {course.code}: {course.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{course.desc}</p>
                </div>
              </div>)}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-primary/5 rounded-xl p-8 border border-primary/10">
          <h3 className="heading-card mb-4">Program Highlights</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-heading font-bold text-primary">60+</p>
              <p className="text-muted-foreground">Credit Hours</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">2</p>
              <p className="text-muted-foreground">Years to Complete</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-primary">4-Year</p>
              <p className="text-muted-foreground">Transfer Ready</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default AcademicsHCC;