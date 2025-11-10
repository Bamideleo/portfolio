export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 90 },
        { name: 'React.js', level: 85 }
      ]
    },
    {
      category: 'Backend',
      skills: [
        { name: 'PHP(Laravel, CodeIgniter)', level: 95 },
        { name: 'Golang', level: 80 },
        { name: 'CodeIgniter', level: 82 },
        { name: 'MySQL', level: 90 }
      ]
    },
    {
      category: 'Tools & DevOps',
      skills: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'CI/CD', level: 80 },
        { name: 'REST APIs', level: 85 },
        { name: 'Responsive Design', level: 92 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-emerald-500/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-6 text-emerald-400">
                {category.category}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-200">{skill.name}</span>
                      <span className="text-emerald-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold mb-6 text-center">Additional Skills</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                'Tailwind CSS', 'Bootstrap', 'jQuery', 'AJAX', 'JSON',
                'RESTful APIs', 'MVC Architecture', 'OOP', 'Database Design',
                'Agile/Scrum', 'Problem Solving', 'Team Collaboration'
              ].map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-slate-700 hover:bg-emerald-500/20 border border-slate-600 hover:border-emerald-500 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
