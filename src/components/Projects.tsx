import { useState } from 'react';
import { ExternalLink, Github, ChevronDown} from 'lucide-react';
import brainBox from '../asset/brainbox-2.gif';
import proto from '../asset/proto-2.gif';
import superai from '../asset/superai.gif';
import humanify from '../asset/humanify.gif';
import ecco from '../asset/ecco.gif';
import coinz from '../asset/coinz.gif';
import appclickaca from '../asset/appclicksite.gif';
import revio from '../asset/revio.gif';
import nipss from '../asset/nipss.gif';
import portal from '../asset/academy.gif';
import tech from '../asset/tech.gif';
import klevabuilder from '../asset/klevabuilder.gif';
import kleva from '../asset/kleva.gif';

export default function Projects() {

  const [visibleCount, setVisibleCount] = useState(3);

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const projects = [
    {
      title: 'Kleva AI',
      description: 'Web application for tracking workouts, nutrition, and progress with data visualization and goal setting features.',
      image:kleva,
      tags: ['Laravel', 'React', 'MySQL', 'Tailwind', 'Deepseek','OpenAI'],
      github: 'https://github.com/Bamideleo/kleva-frontend',
      demo: 'https://mykleva.com/',
      email:'seunbamidele92@gmail.com',
      password:'kleva@111'
    },
     {
      title: 'Kleva Builder',
      description: 'The Web Builder empowers users to create stunning, responsive websites without coding. Featuring drag-and-drop design, customizable templates, hosting integration, and SEO tools, it simplifies professional website creation for businesses, creators, and entrepreneurs.',
      image:klevabuilder,
      tags: ['PHP', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML', 'CSS'],
      github: 'https://github.com/Bamideleo/kleva-editor',
      demo: 'https://live.mykleva.com/admin',
      email:'seunbamidele92@gmail.com',
      password:'kleva@111'
    },
    {
      title: 'BrainBox',
      description: 'BrainBox lets you launch your own ChatGPT-style AI chatbot! Effortlessly generate code, translate text into 55+ languages with unmatched accuracy, and even convert images into videos all in one powerful platform',
      image: brainBox,
      tags: ['Laravel', 'HTML', 'MySQL', 'Bootstrap','OpenAI', 'Gemini'],
      github: '#',
      demo: 'https://mybrainboxapp.com/',
      email:'demo@gmail.com',
      password:'brainbox@111'
    },
    {
      title: 'Proto',
      description: 'Proto is an all-in-one eCommerce Super-Funnel platform that helps users create high-converting products with ease, featuring ready-to-use funnels, built-in products, order tracking, and domain support to launch and scale effortlessly.',
      image: proto,
      tags: ['Laravel', 'HTML', 'MySQL', 'Bootstrap', 'payPal', 'Stripe'],
      github: '#',
      demo: 'https://myprotoapp.com/login',
      email:'demo@gmail.com',
      password:'proto@111'
    },
    {
      title: 'SuperAI',
      description: 'SuperAI is a complete AI platform for creating engaging ads, blogs, and eCommerce content. It supports writing, idea generation, and custom AI bots to automate and enhance every part of your online presence.',
      image: superai,
      tags: ['Laravel', 'React', 'MySQL', 'OpenAI', 'Gemini','ElevenLabs','FALAI'],
      github: 'https://github.com/Bamideleo/SuperAi',
      demo: 'https://profit.mysuperaiapp.com/login',
      email:'demo@gmail.com',
      password:'Superai@111'
    },
    {
      title: 'Humanify',
      description: 'Humanify enables users to create realistic AI Talking Head Videos from text or keywords, featuring customizable avatars, voices, and languages, with tools for script generation, text-to-speech, voiceovers, and speech-to-text transcription.',
      image: humanify,
      tags: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML', 'ElevenLabs'],
      github: '#',
      demo: 'https://humanifyapp.com/login',
      email:'demo@gmail.com',
      password:'seun@111'
    },
    {
      title: 'Ecco',
      description: 'Ecco lets users convert PDFs, Word, and Google Docs to audio, transcribe speech-to-text, edit images, fetch website content, and access an integrated chatbot and marketplace for seamless content creation',
      image: ecco,
      tags: ['CodeIgniter', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML','Azura'],
      github: 'https://github.com/Bamideleo/ecco',
      demo: 'https://myeccoapp.com/',
      email:'demo@gmail.com',
      password:'seun@111'
    },
    {
      title: 'Coinz',
      description: 'Coinz is a cryptocurrency SaaS eCommerce platform that lets users sell products using crypto, convert crypto to USD rates, and access built-in products, customizable templates, and multiple secure payment gateways.',
      image: coinz,
      tags: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML', 'Coinbase'],
      github: '#',
      demo: 'https://mycoinzapp.com/admin',
      email:'demo@gmail.com',
      password:'seun@111'
    },
    {
      title: 'Appclick Academy',
      description: 'This academy website showcases the institution’s services, programs, and achievements. It includes detailed sections for About Us, Contact Information, and Testimonials, providing visitors with insight, credibility, and easy access to essential academy information.',
      image:appclickaca,
      tags: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML'],
      github: '#',
      demo: 'https://appclick.ng/',
      email:'',
      password:''
    },
    {
      title: 'Revio',
      description: 'Revio allows users to create realistic videos of humans or AI characters speaking or singing with natural expressions, lifelike movements, and emotionally rich performances bringing virtual characters to life with unmatched realism.',
      image:revio,
      tags: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML', 'Synic AI'],
      github: '#',
      demo: 'https://myrevioapp.com/',
      email:'demo@gmail.com',
      password:'seun@111'
    },
    {
      title: 'Ai Memo',
      description: 'AI Memo is an intelligent document-sharing platform that lets users exchange files, request documents, and auto-assign them to departments with built-in tracking, instant notifications, and seamless collaboration across teams.',
      image:nipss,
      tags: ['Laravel', 'Angular', 'MySQL', 'Bootstrap', 'HTML', 'OpenAi'],
      github: '#',
      demo: '',
      email:'',
      password:''
    },
    {
      title: 'Academy Portal',
      description: 'The Academy Portal provides students and instructors with seamless access to courses, learning materials, assignments, and progress tracking. It streamlines communication, enhances collaboration, and simplifies academic management for a more engaging and efficient educational experience.',
      image:portal,
      tags: ['CodeIgniter', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML'],
      github: '#',
      demo: 'https://appclick.ng/',
      email:'',
      password:''
    },
    {
      title: 'Tech Website',
      description: 'This Tech website showcases the institution’s services, programs, and achievements. It includes detailed sections for About Us, Contact Information, and Testimonials, providing visitors with insight, credibility, and easy access to essential academy information.',
      image:tech,
      tags: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'HTML', 'ElevenLabs'],
      github: '#',
      demo: 'https://www.appclicktech.net/',
      email:'',
      password:''
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my skills in full-stack development
          </p>
        </div>

        <div className="flex flex-col items-center">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.slice(0, visibleCount).map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
          >
            <div className="relative overflow-hidden h-56">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                <a
                  href={project.github}
                   target="_blank"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors duration-300"
                  aria-label="View on GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors duration-300"
                  aria-label="View live demo"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {project.title}
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                {project.description}
              </p>
              <hr />
              <h5 className="font-bold text-slate-900 mb-3">Demo Details</h5>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Email: {project.email}
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Password: {project.password}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < projects.length && (
        <button
          onClick={handleViewMore}
          className="mt-10 flex items-center bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-2 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <ChevronDown className="w-5 h-5" />
          <span>View More Projects</span> 
        </button>
      )}
    </div>
      </div>
    </section>
  );
}
