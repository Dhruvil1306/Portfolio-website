// ✏️ Edit everything here with your own details.
//
// Tip: wrap a word in *stars* inside a title and it shows in the italic accent style,
// e.g. 'What I *do*'.
//
// Images: put your files in `public/images/` and reference them like '/images/photo.png'.
// Leave a value as '' to show a placeholder.

export const profile = {
  logo: 'dhruvil',
  name: 'Dhruvil Modi',
  role: 'Flutter Developer',
  status: 'Flutter Developer at Adintors',
  headline: { before: 'I build mobile apps that feel', accent: 'effortless.' },
  summary:
    'Flutter developer with 1 year of professional experience building production Android and iOS apps with BLoC, Clean Architecture and REST APIs, plus Django backends when a project needs one.',
  chips: ['Flutter', 'Dart', 'Django'],     // floating chips next to your photo
  photo: '',                                // e.g. '/images/photo.png'
  cv: '/files/Dhruvil_Modi_Resume.pdf',     // file is in public/files/
  email: 'modidhruvil2004@gmail.com',
  phone: '+91 87329 56290',
  // Only links you fill in are shown. Add instagram / dribbble / behance if you want them.
  socials: {
    github: 'https://github.com/Dhruvil1306',
    linkedin: 'https://linkedin.com/in/dhruvil-modi-353603251',
  },
  stats: [
    { value: '1+', label: 'Year of experience' },
    { value: '3+', label: 'Projects built' },
    { value: '2', label: 'Internships' },
  ],
}

// Scrolling strip under the hero
export const stack = [
  'Flutter', 'Dart', 'BLoC / Cubit', 'GetX', 'Clean Architecture', 'REST APIs', 'Dio', 'Freezed',
  'GoRouter', 'Django', 'Django REST Framework', 'Python', 'Firebase', 'MySQL', 'MongoDB',
  'Azure DevOps', 'Git & GitHub', 'Power BI',
]

export const about = {
  title: 'About *me*',
  subtitle: 'A little about who I am and how I work',
  heading: 'Flutter developer with a *Django* backbone.',
  text:
    'I build production Android and iOS apps with Flutter, using BLoC, GetX and Clean Architecture. I work with Django backends and full-stack Flutter–Django integration. Right now I am an Associate Flutter Developer at Adintors in Ahmedabad, where I build new features, responsive interfaces and interactive UI animations, and collaborate through code reviews on Azure DevOps. I care about stable, well-tested code, smooth animations and resilient handling of network and API errors.',
  location: 'Ahmedabad, Gujarat',
  languages: ['Gujarati', 'Hindi', 'English'],
  education: [
    { degree: 'Integrated M.Sc. in Information Technology', school: 'GLS University', period: '2024 – 2026' },
    { degree: 'Integrated B.Sc. in Information Technology', school: 'GLS University', period: '2021 – 2024' },
    { degree: '12th G.H.S.E.B', school: 'SKUM School', period: '2020 – 2021' },
    { degree: '10th G.H.S.E.B', school: 'SKUM School', period: '2018 – 2019' },
  ],
}

// NOTE: the resume has no skill percentages, so these levels are estimates. Adjust them to be true for you.
export const skills = [
  { name: 'Flutter', level: 90 },
  { name: 'Dart', level: 85 },
  { name: 'REST APIs', level: 85 },
  { name: 'Django', level: 70 },
  { name: 'Firebase', level: 65 },
]

export const toolbox = [
  { title: 'Mobile', items: ['Flutter', 'Dart', 'BLoC/Cubit', 'Freezed', 'Dio', 'GoRouter'] },
  { title: 'Backend', items: ['Python', 'Django', 'Django REST Framework', 'Firebase'] },
  { title: 'Databases', items: ['MySQL', 'MongoDB'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Azure DevOps', 'Power BI'] },
  { title: 'Concepts', items: ['Clean Architecture', 'REST APIs', 'State management', 'UI animations'] },
]

// icon options: device, layers, plug, server, frame, sparkles
export const services = {
  title: 'What I *do*',
  subtitle: 'Mobile apps and backends, built clean, tested and ready for production',
  items: [
    { icon: 'device', title: 'Flutter App Development', desc: 'Production-ready Android and iOS apps built with Flutter and Dart.' },
    { icon: 'layers', title: 'Clean Architecture', desc: 'Scalable, well-tested code structured with BLoC, GetX and Clean Architecture.' },
    { icon: 'plug', title: 'REST API Integration', desc: 'Reliable API integration with Dio and Freezed, with resilient handling of network errors.' },
    { icon: 'server', title: 'Django Backend', desc: 'Secure backends and REST APIs built with Python, Django and Django REST Framework.' },
    { icon: 'frame', title: 'UI from Figma', desc: 'Responsive, pixel-accurate Flutter screens built from Figma designs.' },
    { icon: 'sparkles', title: 'UI Animations', desc: 'Smooth, interactive animations that make apps feel polished.' },
  ],
}

// Newest first. Set `current: true` on the role you are in now.
export const experience = {
  title: 'My *journey*',
  subtitle: 'Where I have worked and what I have done',
  items: [
    {
      role: 'Associate Flutter Developer',
      company: 'Adintors',
      period: '07/2026 – Present',
      location: 'Ahmedabad, Gujarat',
      current: true,
      points: [
        'Develop and maintain production Flutter applications using BLoC, GetX, and Clean Architecture.',
        'Build new features, responsive interfaces, and interactive UI animations.',
        'Integrate REST APIs and manage application state.',
        'Collaborate through code reviews and pull requests using Azure DevOps.',
      ],
    },
    {
      role: 'Flutter Developer Intern',
      company: 'Adintors',
      period: '01/2026 – 06/2026',
      location: 'Ahmedabad, Gujarat',
      points: [
        'Developed responsive Flutter UI screens based on Figma designs.',
        'Integrated REST APIs using Dio and Freezed models.',
        'Implemented application features using BLoC and GetX.',
      ],
    },
    {
      role: 'Network Architecture Design Intern',
      company: 'Tata Motors',
      period: '05/2023 – 07/2023',
      location: 'Sanand, Gujarat',
      points: [
        'Led a network architecture project at Tata Motors, optimizing IT infrastructure by identifying inefficiencies and implementing secure, scalable solutions.',
      ],
    },
  ],
}

export const portfolio = {
  title: 'Selected *work*',
  subtitle: 'A few things I have built',
  categories: ['All', 'Full-Stack', 'Web App'],
  projects: [
    {
      title: 'PrintNest – Smart Printing Solution',
      category: 'Full-Stack',
      period: '11/2024 – 03/2025',
      desc: 'A secure Flutter–Django application that enables seamless document printing across both web and mobile platforms.',
      tags: ['Flutter', 'Django', 'REST API'],
      image: '',      // e.g. '/images/printnest.png'
      link: '',       // e.g. 'https://github.com/Dhruvil1306/printnest'
    },
    {
      title: 'Hospital Management System',
      category: 'Web App',
      period: '04/2025 – 06/2025',
      desc: 'A secure Django-based hospital management system built to streamline and optimize healthcare operations.',
      tags: ['Django', 'Python'],
      image: '',
      link: '',
    },
  ],
}

export const contact = {
  title: 'Let’s build something *great* together',
  subtitle: 'Have a project in mind or want to work together? Send me a message and I will get back to you.',
}
