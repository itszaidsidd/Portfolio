
import React from 'react';
import photo from "../assets/pic2.png";

const About = () => {

  const languages = [
    'Java',
    'Python',
    'C',
    'C++',
    'JavaScript',
  ];

  const frontendDevelopment = [
    'React.js',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Bootstrap',
  ];

  const backendDevelopment = [
    'Spring Boot',
    'Spring Security',
    'Spring Data JPA',
    'REST APIs',
    'Node.js',
    'Express.js',
  ];

  const databases = [
    'MySQL',
    'Oracle',
    'MongoDB',
  ];

  const toolsAndPlatforms = [
    'Git',
    'GitHub',
    'Docker',
    'Vercel',
    'Render',
  ];

  const skillGroups = [
    { title: 'Programming Languages', skills: languages },
    { title: 'Frontend Development', skills: frontendDevelopment },
    { title: 'Backend Development', skills: backendDevelopment },
    { title: 'Databases', skills: databases },
    { title: 'Tools & Platforms', skills: toolsAndPlatforms },
  ];

  return (
    <section
      id="about"
      className="bg-slate-50 w-full py-16 sm:py-20 px-5 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* About Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 items-center">

          {/* Profile Photo - First on Mobile */}
          <div className="flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full border-4 border-blue-600 p-2 shadow-2xl bg-white flex justify-center items-center">
              <div className="w-full h-full rounded-full bg-slate-200 overflow-hidden">
                <img
                  src={photo}
                  alt="Mohd Zaid - Java Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="lg:col-span-2 order-2 lg:order-1">

            <div className="mb-6">
              <span className="text-sm font-semibold tracking-widest text-blue-600 uppercase border-b-2 border-blue-600 pb-1 inline-block">
                About Me
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mt-4 tracking-tight">
                MOHD ZAID
              </h1>

              <p className="text-xl sm:text-2xl font-semibold text-slate-700 mt-3">
                Java Developer | MCA Student
              </p>

              <p className="text-slate-500 italic text-sm sm:text-base mt-2">
                Dr. A.P.J. Abdul Kalam Technical University, India
              </p>
            </div>

            <hr className="border-slate-200 my-6" />

            {/* About Description */}
            <div className="bg-white border-l-4 border-blue-600 rounded-r-xl p-5 sm:p-6 shadow-sm">
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                I am a software developer with a BCA degree (2025) and
                currently pursuing my MCA. I focus on building web
                applications using Java, Spring Boot, REST APIs, MySQL,
                and React.js, with an interest in writing clean and
                maintainable code. Alongside development, I bring
                experience in teaching computer science and explaining
                technical concepts.
              </p>
            </div>

          </div>

        </div>

        {/* Technical Expertise */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-slate-200">

          <div className="mb-10">
            <span className="text-sm font-semibold tracking-widest text-blue-600 uppercase">
              What I Work With
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Technical Expertise
            </h2>

            <p className="text-slate-500 mt-2 text-base">
              Technologies and tools I use to build software applications.
            </p>
          </div>

          {/* Skills - Clean Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9">

            {skillGroups.map((group, index) => (
              <div key={group.title} className="group">

                {/* Category Heading */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-1.5 h-6 rounded-full bg-blue-600"></span>

                  <h3 className="text-base sm:text-lg font-bold text-slate-800 tracking-wide">
                    {group.title}
                  </h3>
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white text-slate-800 border border-slate-200 shadow-sm font-medium text-sm sm:text-base rounded-full py-2 px-4 hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all duration-200 cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Subtle Bottom Divider */}
                <div className="mt-7 border-b border-slate-200"></div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
