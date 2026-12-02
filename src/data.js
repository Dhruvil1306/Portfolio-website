// ✏️ Edit everything here with your own details.
//
// Images: put your files in the `public/images/` folder and reference them
// like '/images/photo.png' (the code adds the GitHub Pages base path for you).
// Leave a value as '' to show a placeholder.

export const profile = {
  logo: 'DM',
  greeting: 'Hi I am',
  name: 'Dhruvil Modi',
  role: 'Flutter Developer',
  photo: '',                              // e.g. '/images/photo.png'
  cv: '/files/Dhruvil_Modi_Resume.pdf',   // file is in public/files/
  email: 'modidhruvil2004@gmail.com',
  phone: '+91 87329 56290',
  // Only links you fill in are shown. Add instagram / dribbble / behance if you want them.
  socials: {
    github: 'https://github.com/Dhruvil1306',
    linkedin: 'https://linkedin.com/in/dhruvil-modi-353603251',
  },
  stats: [
    { value: '1+', label: 'Year Experience' },
    { value: '3+', label: 'Projects Built' },
    { value: '2', label: 'Internships' },
  ],
}

export const services = {
  title: 'Services',
  subtitle: 'Mobile apps and backends, built clean, tested and ready for production',
  items: [
    { title: 'Flutter App Development', desc: 'Production-ready Android and iOS apps built with Flutter and Dart.' },
    { title: 'Clean Architecture', desc: 'Scalable, well-tested code structured with BLoC, GetX and Clean Architecture.' },
    { title: 'REST API Integration', desc: 'Reliable API integration with Dio and Freezed, with resilient handling of network errors.' },
    { title: 'Django Backend', desc: 'Secure backends and REST APIs built with Python, Django and Django REST Framework.' },
    { title: 'UI from Figma', desc: 'Responsive, pixel-accurate Flutter screens built from Figma designs.' },
    { title: 'UI Animations', desc: 'Smooth, interactive animations that make apps feel polished.' },
  ],
}

export const about = {
  title: 'About Me',
  subtitle: 'Flutter developer with Django backend experience',
  photo: '',                              // e.g. '/images/about.png'
  text:
    'Flutter developer with 1 year of professional experience building production Android and iOS apps using BLoC, Clean Architecture and REST APIs. Experienced with Django backends and full-stack Flutter–Django integration. Currently working as an Associate Flutter Developer at Adintors in Ahmedabad, where I build new features, responsive interfaces and interactive UI animations, and collaborate through code reviews on Azure DevOps. I focus on stable, well-tested code, smooth UI animations and resilient handling of network and API errors.',
}

// NOTE: the resume has no skill percentages, so these levels are estimates. Adjust them to be honest to you.
export const skills = [
  { name: 'Flutter', level: 90, mark: 'Fl' },
  { name: 'Dart', level: 85, mark: 'Dt' },
  { name: 'Django', level: 70, mark: 'Dj' },
  { name: 'REST APIs', level: 85, mark: 'API' },
  { name: 'Firebase', level: 65, mark: 'Fb' },
]

export const portfolio = {
  title: 'Portfolio',
  categories: ['All', 'Full-Stack', 'Web App'],
  projects: [
    { title: 'PrintNest', category: 'Full-Stack', image: '' },
    { title: 'Hospital Management System', category: 'Web App', image: '' },
  ],
}

export const contact = {
  title: 'Contact me',
  subtitle: 'Cultivating Connections: Reach Out and Connect with Me',
}