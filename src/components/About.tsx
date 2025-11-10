import { Code2, Rocket, Users } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code'
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Efficient development with modern tools and methodologies'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Strong team player with excellent communication skills'
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              I'm a passionate Full Stack Web Developer with a strong focus on building modern, 
              responsive, and intelligent web applications. With expertise across both frontend 
              and backend technologies, I create seamless user experiences powered by robust, 
              scalable server-side systems and AI-driven solutions.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
             My journey in web development has equipped me with proficiency in React.js for dynamic 
             frontends, Laravel and CodeIgniter for powerful backend architectures, and MySQL for 
             efficient data management. I integrate AI and automation tools to enhance user interactivity, 
             streamline workflows, and deliver smarter digital experiences.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
             I’m well-versed in modern development practices, including version control with GitHub, 
             automated deployment through CI/CD pipelines, and continuous integration of machine 
             learning APIs into web platforms.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Constantly evolving with emerging technologies, I’m driven to deliver high-quality, 
              future-ready solutions that go beyond expectations. Whether it’s a complex web platform, 
              an AI-integrated system, or a sleek landing page, I approach every project with innovation, 
              precision, and dedication.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
