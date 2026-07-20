import type { File } from 'payload'

import config from '@payload-config'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload } from 'payload'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const assetsDirectory = path.resolve(dirname, '../seed-assets/portfolio')
const payload = await getPayload({ config })

async function getOrCreateMedia(name: string, alt: string, mimetype: string) {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    where: { filename: { equals: name } },
  })

  if (existing.docs[0]) return existing.docs[0]

  const filePath = path.join(assetsDirectory, name)
  const [data, fileStats] = await Promise.all([readFile(filePath), stat(filePath)])
  const file: File = { data, mimetype, name, size: fileStats.size }

  return payload.create({
    collection: 'media',
    data: { alt },
    file,
  })
}

payload.logger.info('Importing portfolio media...')

const [logo, profileImage, roundTextImage, favicon, backgroundMedia] = await Promise.all([
  getOrCreateMedia('logo.png', 'Adeela Saleem logo', 'image/png'),
  getOrCreateMedia('me.jpg', 'Adeela Saleem portrait', 'image/jpeg'),
  getOrCreateMedia('round-text.png', 'My projects circular text', 'image/png'),
  getOrCreateMedia('favicon.png', 'Adeela Saleem favicon', 'image/png'),
  getOrCreateMedia('video1.mp4', 'Abstract dark background', 'video/mp4'),
])

payload.logger.info('Updating the editable Portfolio global...')

await payload.updateGlobal({
  slug: 'portfolio',
  context: { disableRevalidate: true },
  data: {
    design: {
      accentColor: '#fa5252',
      backgroundColor: '#050505',
      textColor: '#ffffff',
      mutedColor: '#999999',
      panelColor: 'rgba(9,9,9,0.78)',
      borderColor: '#565656',
      backgroundOpacity: 0.3,
      backgroundMedia: backgroundMedia.id,
      favicon: favicon.id,
      logo: logo.id,
      profileImage: profileImage.id,
      roundTextImage: roundTextImage.id,
    },
    seo: {
      title: 'Adeela Saleem - CS Student & Aspiring ML Engineer',
      description:
        'Portfolio of Adeela Saleem, a computer science student focused on machine learning and data science.',
    },
    profile: {
      designation: 'CS Student & Aspiring ML Engineer',
      email: 'adeela88sal@gmail.com',
      address: 'Karachi, Pakistan',
      copyright: '© 2025 Adeela Saleem',
      buttonLabel: 'Get In Touch',
      buttonUrl: 'mailto:adeela88sal@gmail.com',
    },
    navigationSettings: {
      menuLabel: 'Menu',
      openMenuLabel: 'Open navigation',
      closeMenuLabel: 'Close navigation',
    },
    socialLinks: [
      { label: 'GitHub', url: 'https://github.com/Adeela-saleem', icon: 'github' },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/adeela-saleem-a89414277/',
        icon: 'linkedin',
      },
      { label: 'Email', url: 'mailto:adeela88sal@gmail.com', icon: 'mail' },
    ],
    navigation: [
      { label: 'Home', target: '#home', icon: 'home' },
      { label: 'About', target: '#about', icon: 'user' },
      { label: 'Education', target: '#resume', icon: 'briefcase' },
      { label: 'Certifications', target: '#certifications', icon: 'certificate' },
      { label: 'Specialization', target: '#services', icon: 'layers' },
      { label: 'Skills', target: '#skills', icon: 'shapes' },
      { label: 'Projects', target: '#portfolio', icon: 'grid' },
      { label: 'Contact', target: '#contact', icon: 'mail' },
    ],
    hero: {
      eyebrow: 'Introduce',
      eyebrowIcon: 'home',
      heading: "Hi, I'm",
      highlight: 'Adeela Saleem',
      description:
        'CS student passionate about machine learning and data science. I enjoy working with data, building models, and growing through hands-on projects.',
      scrollLabel: 'Go to projects',
      scrollTarget: '#portfolio',
      scrollSymbol: '↓',
      metrics: [
        { value: 'Final', label: 'Year BSCS\nStudent' },
        { value: '10+', label: 'Projects built\nwhile learning' },
      ],
    },
    about: {
      eyebrow: 'About',
      eyebrowIcon: 'user',
      heading: 'Curious mind,',
      highlight: 'learning by doing',
      paragraphs: [
        {
          text: "I'm a Computer Science student at Jinnah University for Women, Karachi, building strong foundations in Python, data analysis, and machine learning. My focus is on hands-on practice — working with real datasets, understanding how models work, and writing clean code.",
        },
        {
          text: "I'm actively looking for internship opportunities in data science or ML where I can learn from professionals and contribute to real-world projects.",
        },
      ],
    },
    educationSection: {
      eyebrow: 'Education',
      eyebrowIcon: 'briefcase',
      heading: 'My',
      highlight: 'Education',
      items: [
        {
          date: '2023 – Present',
          title: 'BSCS — Bachelor of Computer Science',
          subtitle: 'Jinnah University for Women, Nazimabad, Karachi',
        },
        {
          date: '2020 – 2022',
          title: 'Intermediate (Pre-Engineering)',
          subtitle: 'Sir Syed Govt. Girls College, Nazimabad, Karachi',
        },
        {
          date: '2018 – 2020',
          title: 'Matriculation (Science)',
          subtitle: '786 Children Academy School, Hawks Bay Road, Karachi',
        },
      ],
    },
    certificationsSection: {
      eyebrow: 'Certifications',
      eyebrowIcon: 'certificate',
      heading: 'My',
      highlight: 'Certifications',
      items: [
        { date: '2025', title: 'DataCamp Scholarship', subtitle: 'FAST University, DataCon 2024' },
        { date: '2024', title: 'Certification of Participation', subtitle: 'Dramatic Society' },
        { date: '2023', title: 'Certification of Volunteering', subtitle: 'JTech Event' },
        {
          date: '2023',
          title: 'Certification of Participation',
          subtitle: 'Marketing Team Contribution',
        },
      ],
    },
    specializationsSection: {
      eyebrow: 'Specializations',
      eyebrowIcon: 'layers',
      heading: "What I'm",
      highlight: 'Learning & Building',
      items: [
        {
          icon: 'brain',
          title: 'Machine Learning',
          description:
            'Supervised & unsupervised learning, model evaluation, Scikit-Learn, regression, classification, and clustering — currently working through regularization and beyond.',
        },
        {
          icon: 'chart',
          title: 'Data Analysis & EDA',
          description:
            'Exploratory data analysis, data cleaning, and visualization using Pandas, NumPy, Matplotlib, and Seaborn on real-world datasets.',
        },
        {
          icon: 'database',
          title: 'Data & Tools',
          description:
            'Working with MySQL, MongoDB, Git, and Jupyter Notebook as part of building complete data pipelines and project workflows.',
        },
      ],
    },
    skillsSection: {
      eyebrow: 'Skills',
      eyebrowIcon: 'shapes',
      heading: 'My',
      highlight: 'Tech Stack',
      categories: [
        {
          title: 'Languages & Core',
          skills: [
            { symbol: '🐍', label: 'Python' },
            { symbol: '☕', label: 'Java' },
            { symbol: '🌐', label: 'HTML / CSS' },
            { symbol: '⚡', label: 'JavaScript' },
          ],
        },
        {
          title: 'Data & ML Libraries',
          skills: [
            { symbol: '🐼', label: 'Pandas' },
            { symbol: '🔢', label: 'NumPy' },
            { symbol: '📊', label: 'Matplotlib' },
            { symbol: '📈', label: 'Seaborn' },
            { symbol: '🤖', label: 'Scikit-Learn' },
          ],
        },
        {
          title: 'Databases',
          skills: [
            { symbol: '🗄️', label: 'MySQL' },
            { symbol: '🌿', label: 'MongoDB' },
            { symbol: '📋', label: 'MS Access' },
          ],
        },
        {
          title: 'Tools & Platforms',
          skills: [
            { symbol: '🐙', label: 'Git & GitHub' },
            { symbol: '📓', label: 'Jupyter Notebook' },
            { symbol: '🎨', label: 'Figma' },
            { symbol: '🖼️', label: 'Adobe Photoshop' },
            { symbol: '✏️', label: 'Canva' },
            { symbol: '⚛️', label: 'React (learning)' },
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Portfolio',
      eyebrowIcon: 'grid',
      heading: "Projects I've",
      highlight: 'Built & Learned From',
      items: [
        {
          title: 'ML Models',
          url: 'https://github.com/Adeela-saleem/ML_models',
          description:
            'Implementations of core machine learning algorithms — regression, classification, and evaluation — built while studying Scikit-Learn hands-on.',
          tags: [
            { label: 'Python' },
            { label: 'Scikit-Learn' },
            { label: 'Jupyter' },
            { label: 'ML' },
          ],
        },
        {
          title: 'Data Visualization',
          url: 'https://github.com/Adeela-saleem/Matplotlib',
          description:
            'Matplotlib and Seaborn notebooks exploring different chart types — histograms, scatter plots, heatmaps — applied to real datasets.',
          tags: [
            { label: 'Python' },
            { label: 'Matplotlib' },
            { label: 'Seaborn' },
            { label: 'EDA' },
          ],
        },
        {
          title: 'Pandas & Data Analysis',
          url: 'https://github.com/Adeela-saleem/pandas',
          description:
            'Data manipulation practice — handling missing values, cleaning messy datasets, groupby operations, and exploratory analysis workflows.',
          tags: [
            { label: 'Python' },
            { label: 'Pandas' },
            { label: 'NumPy' },
            { label: 'Data Cleaning' },
          ],
        },
        {
          title: 'Python Practice',
          url: 'https://github.com/Adeela-saleem/pythonPractice',
          description:
            'Exercises on Python fundamentals — OOP, data structures, and problem-solving. Built as part of strengthening my core programming foundation.',
          tags: [{ label: 'Python' }, { label: 'OOP' }, { label: 'DSA' }],
        },
      ],
      buttonLabel: 'View All on GitHub',
      buttonUrl: 'https://github.com/Adeela-saleem',
    },
    contactSection: {
      eyebrow: 'Contact',
      eyebrowIcon: 'mail',
      heading: "Let's",
      highlight: 'Connect',
      description:
        "Feel free to reach out — whether it's an internship opportunity, a project idea, or just a hello.",
      links: [
        {
          label: 'Email',
          value: 'adeela88sal@gmail.com',
          url: 'mailto:adeela88sal@gmail.com',
          icon: 'mail',
        },
        {
          label: 'LinkedIn',
          value: 'Adeela Saleem',
          url: 'https://www.linkedin.com/in/adeela-saleem-a89414277/',
          icon: 'linkedin',
        },
        {
          label: 'GitHub',
          value: 'github.com/Adeela-saleem',
          url: 'https://github.com/Adeela-saleem',
          icon: 'github',
        },
      ],
    },
  },
})

payload.logger.info('Portfolio content and media imported successfully.')
await payload.destroy()
