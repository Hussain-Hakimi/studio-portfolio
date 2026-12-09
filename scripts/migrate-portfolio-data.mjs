/* global process, console */
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createClient} from '@sanity/client'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const studioRoot = path.resolve(__dirname, '..')
const portfolioRoot = path.resolve(studioRoot, '..', 'hussain-hakimi-final-portfolio-website')

const projectId = process.env.SANITY_PROJECT_ID || '221qsou7'
const dataset = process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN || process.env.SANITY_WRITE_TOKEN

if (!token) {
  console.error(
    'Missing SANITY_API_TOKEN (with Editor/Write permissions). Run with:\n  $env:SANITY_API_TOKEN="..."; node scripts/migrate-portfolio-data.mjs',
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-02-01',
  token,
  useCdn: false,
})

function key(prefix, idx) {
  return `${prefix}-${idx}-${Math.random().toString(36).slice(2, 8)}`
}

function parseInlineSpans(text) {
  const children = []
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_)/g
  let last = 0
  let match
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      children.push({
        _type: 'span',
        _key: key('span', children.length),
        text: text.slice(last, match.index),
        marks: [],
      })
    }
    const tokenText = match[0]
    if (tokenText.startsWith('`')) {
      children.push({
        _type: 'span',
        _key: key('span', children.length),
        text: tokenText.slice(1, -1),
        marks: ['code'],
      })
    } else if (tokenText.startsWith('**')) {
      children.push({
        _type: 'span',
        _key: key('span', children.length),
        text: tokenText.slice(2, -2),
        marks: ['strong'],
      })
    } else {
      children.push({
        _type: 'span',
        _key: key('span', children.length),
        text: tokenText.slice(1, -1),
        marks: ['em'],
      })
    }
    last = match.index + tokenText.length
  }
  if (last < text.length) {
    children.push({
      _type: 'span',
      _key: key('span', children.length),
      text: text.slice(last),
      marks: [],
    })
  }
  return children.length
    ? children
    : [{_type: 'span', _key: key('span', 0), text: '', marks: []}]
}

function markdownToPortableText(markdown) {
  const lines = String(markdown || '').trim().split('\n')
  const blocks = []
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim()
    if (!line) continue

    if (line.startsWith('### ')) {
      blocks.push({
        _type: 'block',
        _key: key('blk', blocks.length),
        style: 'h3',
        markDefs: [],
        children: parseInlineSpans(line.slice(4)),
      })
    } else if (line.startsWith('## ')) {
      blocks.push({
        _type: 'block',
        _key: key('blk', blocks.length),
        style: 'h2',
        markDefs: [],
        children: parseInlineSpans(line.slice(3)),
      })
    } else if (line.startsWith('- ')) {
      blocks.push({
        _type: 'block',
        _key: key('blk', blocks.length),
        style: 'normal',
        listItem: 'bullet',
        level: 1,
        markDefs: [],
        children: parseInlineSpans(line.slice(2)),
      })
    } else if (/^\d+\.\s+/.test(line)) {
      blocks.push({
        _type: 'block',
        _key: key('blk', blocks.length),
        style: 'normal',
        listItem: 'number',
        level: 1,
        markDefs: [],
        children: parseInlineSpans(line.replace(/^\d+\.\s+/, '')),
      })
    } else {
      blocks.push({
        _type: 'block',
        _key: key('blk', blocks.length),
        style: 'normal',
        markDefs: [],
        children: parseInlineSpans(line),
      })
    }
  }
  return blocks
}

async function uploadAsset(type, relativePath, filenameOverride) {
  const fullPath = path.join(portfolioRoot, relativePath)
  if (!fs.existsSync(fullPath)) {
    console.warn(`Skipping missing asset: ${relativePath}`)
    return null
  }
  const stream = fs.createReadStream(fullPath)
  const asset = await client.assets.upload(type, stream, {
    filename: filenameOverride || path.basename(fullPath),
  })
  return {_type: type, asset: {_type: 'reference', _ref: asset._id}}
}

async function upsertBySlug(type, slug, doc) {
  const existing = await client.fetch(
    `*[_type == $type && slug.current == $slug][0]{_id}`,
    {type, slug},
  )
  if (existing?._id) {
    await client.patch(existing._id).set(doc).commit()
    console.log(`Updated ${type}: ${slug} (${existing._id})`)
  } else {
    const created = await client.create({_type: type, ...doc})
    console.log(`Created ${type}: ${slug} (${created._id})`)
  }
}

async function run() {
  console.log('Starting Sanity migration...')

  // 1. Site Settings Singleton
  const heroImage = await uploadAsset('image', 'public/images/Hussain Hakimi.jpeg', 'hussain-hakimi.jpeg')
  const resumePdf = await uploadAsset('file', 'public/resume (5).pdf', 'Hussain-Hakimi-Resume.pdf')

  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: 'Hussain Hakimi',
    siteTitle: 'Software Engineer',
    siteDescription:
      'Software Engineering Student at UET Lahore. Frontend developer passionate about building beautiful, performant web experiences.',
    siteUrl: 'https://hussainhakimidev.vercel.app',
    heroStatus: 'Available for internships',
    heroTitle: "Hi, I'm Hussain Hakimi",
    heroSubtitle:
      'Software Engineering student at UET Lahore, passionate about frontend development, database design, and data analytics. I build beautiful, performant web experiences.',
    ...(heroImage ? {heroImage: {...heroImage, alt: 'Hussain Hakimi'}} : {}),
    heroStats: [
      {_key: 'stat-1', value: '3', label: 'Featured Projects'},
      {_key: 'stat-2', value: '3', label: 'Focus Areas'},
      {_key: 'stat-3', value: '2025–29', label: 'Study Track'},
    ],
    aboutHeading: 'From Business to Building Software',
    aboutStory: [
      "I'm Hussain Hakimi, a Software Engineering student at UET Lahore with a unique background. I started my academic journey in Business Administration, but a chance encounter with web development changed my trajectory forever.",
      'What began as curiosity quickly became passion. I spent countless nights building projects, learning new technologies, and immersing myself in the developer community. The ability to create something from nothing — just logic and creativity — captivated me.',
      'Today, I focus on frontend development, database design, and data analytics. I believe in building software that is not just functional, but beautiful and accessible to everyone. My business background gives me a unique perspective on product thinking and user experience.',
      "Outside coursework, I keep learning by building small projects, documenting what I learn, and exploring practical uses for software. I'm always looking for opportunities to improve and collaborate on meaningful work.",
    ],
    aboutValues: [
      {_key: 'val-1', title: 'Craftsmanship', description: 'I believe in writing clean, maintainable code that stands the test of time.'},
      {_key: 'val-2', title: 'Accessibility', description: 'The web should be usable by everyone, regardless of ability.'},
      {_key: 'val-3', title: 'Performance', description: 'Every millisecond matters. Fast experiences are good experiences.'},
      {_key: 'val-4', title: 'Continuous Learning', description: "Technology evolves rapidly, and I'm committed to growing with it."},
    ],
    education: {
      degree: 'BS Software Engineering',
      university: 'University of Engineering & Technology, Lahore',
      period: '2025 – 2029',
      focus: 'Frontend Development, Database Design, Data Analytics',
    },
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'TypeScript',
      'Python',
      'C#',
      'SQL',
      'Git',
      'GitHub',
      'Database Design',
      'Data Analytics',
      'Responsive Design',
    ],
    ...(resumePdf ? {resumePdf} : {}),
    socialLinks: {
      github: 'https://github.com/Hussain-Hakimi',
      linkedin: 'https://linkedin.com/in/hussain-hakimi',
      youtube: 'https://www.youtube.com/@hussain_hakimi',
      instagram: 'https://www.instagram.com/hussainhakimi2026/',
      facebook: 'https://www.facebook.com/profile.php?id=61594340527133',
    },
  })
  console.log('Synced singleton: siteSettings')

  // 2. Experience
  const existingExp = await client.fetch(
    `*[_type == "experience" && title == $title && organization == $org][0]{_id}`,
    {title: 'Software Engineering Student', org: 'UET Lahore'},
  )
  if (!existingExp?._id) {
    await client.create({
      _type: 'experience',
      title: 'Software Engineering Student',
      organization: 'UET Lahore',
      period: '2025 – 2029',
      description:
        "Pursuing a Bachelor's in Software Engineering. Coursework includes Data Structures, Algorithms, Database Systems, Web Development, and Software Architecture.",
      icon: '🏛️',
      order: 1,
    })
    console.log('Created experience: Software Engineering Student')
  }

  // 3. Projects (upload screenshots once and reuse)
  const dashboardImg = await uploadAsset('image', 'src/assets/projects/dashboard.png', 'dashboard.png')
  const portfolioImg = await uploadAsset(
    'image',
    'src/assets/projects/Hussain Portfolio website .jpeg',
    'hussain-portfolio-website.jpeg',
  )
  const storeImg = await uploadAsset(
    'image',
    'src/assets/projects/store management system.PNG',
    'store-management-system.png',
  )

  const projectItems = [
    {
      slug: 'maktab-management-system',
      title: 'Maktab Management System',
      category: 'software',
      year: '2026',
      featured: true,
      order: 1,
      summary: 'An offline-first Windows application for managing Afghan school records and administration.',
      description:
        'Maktab is a self-contained school management system for institutions that need reliable academic, attendance, reporting, and administration workflows without internet access.',
      role: 'Developer; the documented work includes the layered architecture, application workflows, localization, security, backups, imports, tests, and CI configuration.',
      problem:
        'Schools with limited connectivity and modest hardware need software that supports Dari/Persian workflows, Afghan grading conventions, multiple academic years, and safe local data management.',
      solution:
        'A WPF desktop application backed by SQLite combines academic management, attendance, reporting, authentication, audit logging, import/export, and backup tools in one offline system.',
      keyFeatures: [
        'Student enrollment and profiles',
        'Marks, attendance, grading, and promotion',
        'Dari/Persian RTL interface',
        'PDF reports and Excel/CSV workflows',
        'Role-based access and audit logging',
        'Backup, restore, integrity checks, and USB export',
      ],
      implementation:
        'Clean Architecture separates domain rules, application services, SQLite infrastructure, the WPF UI, and unit/integration tests. Dependency injection, repositories, transactions, foreign keys, and SQLite WAL mode protect maintainability and data integrity.',
      decisions: [
        'SQLite for zero-configuration offline storage',
        'WPF for the Windows environments used by target schools',
        'PBKDF2 password hashing and application-level authorization',
        'Transactional promotion and explicit academic-year scoping',
        'ClosedXML for practical Excel-based school workflows',
      ],
      challenges: [
        'Offline operation was addressed with local storage, startup backups, retention policies, integrity checks, and USB export.',
        'Regional workflows were addressed with RTL localization, Afghan grading rules, localized dates, and configurable promotion thresholds.',
        'Unauthorized changes were limited with role checks, teacher assignments, protected services, and audit logs.',
      ],
      results:
        'The project consolidates core school operations that would otherwise be spread across spreadsheets and tools. Version 1.9.1 is described as a production-hardening candidate pending a full regression run and real-school pilot.',
      tech: ['C# 12', '.NET 8', 'WPF', 'SQLite', 'QuestPDF', 'ClosedXML', 'xUnit', 'GitHub Actions'],
      repoUrl: 'https://github.com/Hussain-Hakimi/Maktab-Management-System',
    },
    {
      slug: 'data-visualization-system',
      title: 'Interactive Data Visualization System',
      category: 'analytics',
      year: '2026',
      featured: true,
      order: 2,
      summary: 'A Flask application that turns student marks into customizable charts downloadable as PNG images.',
      description:
        'Users enter student names and marks, manage the records, select a chart type, customize the appearance, and generate a visual representation of the data.',
      role: 'Developer; built the Flask app and API, Matplotlib graph generator, HTML/CSS/JavaScript interface, validation, responsive styling, and PNG download flow.',
      problem:
        'Raw marks are difficult to compare when shown only as numbers, so the project needed a simple, safe way to explore and visualize student performance.',
      solution:
        'A browser frontend sends validated data to a Flask endpoint, where Matplotlib generates bar, line, pie, or scatter charts and returns them as PNG responses.',
      keyFeatures: [
        'Marks validation from 0 to 100',
        'Add, review, and delete records',
        'Bar, line, pie, and scatter charts',
        'Color and size customization',
        'Loading and error states',
        'PNG display and download',
        'Responsive layout and escaped names',
      ],
      implementation:
        'Vanilla JavaScript stores records in browser memory and posts names, marks, graph type, color, and size to /generate-graph. The server validates matching arrays and uses Matplotlib Agg for non-interactive image generation.',
      decisions: [
        'Flask keeps the graph API clear and focused',
        'Matplotlib Agg works without a graphical desktop',
        'Dedicated graph functions keep visualization logic understandable',
        'Blob handling supports both display and download without another endpoint',
        'HTML escaping prevents raw user input from becoming page markup',
      ],
      challenges: [
        'Different chart types were routed to dedicated Matplotlib functions.',
        'Table synchronization was handled by rebuilding the view from a single JavaScript records array.',
        'Responsive CSS adapts forms, actions, and the graph container to smaller screens.',
      ],
      results:
        'The project demonstrates the complete path from browser data entry through a Python API to generated visual output, while practicing validation, binary responses, and responsive interface design.',
      tech: ['HTML', 'CSS', 'Vanilla JavaScript', 'Python', 'Flask', 'Matplotlib', 'Flask-CORS', 'NumPy', 'PNG'],
      mainImage: dashboardImg ? {...dashboardImg, alt: 'Interactive data visualization project screenshot'} : undefined,
      repoUrl: 'https://github.com/Hussain-Hakimi/DataManipulation-Project',
    },
    {
      slug: 'developer-portfolio',
      title: 'Hussain Hakimi Portfolio Website',
      category: 'frontend',
      year: '2026',
      featured: true,
      order: 3,
      summary: 'A responsive React and TypeScript portfolio for presenting projects, skills, experience, and learning.',
      description:
        'A public-facing portfolio that organizes projects, technical skills, education, experience, blog content, and contact information in one maintainable site.',
      role: 'Developer; designed the interface, reusable components, centralized content model, responsive layouts, navigation tools, and deployment-ready structure.',
      problem:
        'A growing software engineering journey needed an accessible place to present different project types and technical context without overwhelming visitors.',
      solution:
        'A Vite-powered React single-page application uses reusable components and centralized data for project filtering, case studies, navigation, SEO, and responsive presentation.',
      keyFeatures: [
        'Project filtering and case studies',
        'Responsive desktop and mobile navigation',
        'Dark midnight-sky visual system',
        'Command palette and anchored navigation',
        'Blog, skills, experience, and contact sections',
        'SEO metadata, sitemap, and reduced-motion support',
      ],
      implementation:
        'Typed project and site data feed reusable React components and route-level pages. Vite builds the application, while CSS layers provide responsive layouts, themes, animations, and accessibility states.',
      decisions: [
        'Centralized content keeps updates separate from presentation',
        'Component-based React structure supports consistent rendering',
        'Responsive CSS and mobile navigation serve smaller screens',
        'Route-aware SEO improves page sharing and discoverability',
      ],
      challenges: [
        'Different content types are represented by structured data objects.',
        'Consistent project cards are rendered from the shared project model.',
        'Content-heavy navigation is shortened with anchored links and a command palette.',
      ],
      results:
        'The site provides a public home for projects, learning, skills, and goals, and demonstrates React component design, typed data, responsive UI, filtering, and deployable frontend structure.',
      tech: ['React', 'TypeScript', 'Vite', 'CSS', 'Lucide React', 'Git', 'GitHub', 'Vercel'],
      mainImage: portfolioImg ? {...portfolioImg, alt: 'Hussain Hakimi portfolio website screenshot'} : undefined,
      liveUrl: 'https://hussain-developer.vercel.app',
      repoUrl: 'https://github.com/Hussain-Hakimi/Portfolio_website',
    },
    {
      slug: 'mh-mega-mall',
      title: 'MH Mega Mall',
      category: 'frontend',
      year: '2026',
      featured: false,
      order: 4,
      summary: 'An e-commerce-style web project with product browsing, account forms, and a local shopping cart.',
      description:
        'MH Mega Mall combines a browser-based storefront prototype with a separate Python command-line prototype for users, products, roles, and carts.',
      role: 'Individual developer across the frontend, Python prototype, styling, and asset work.',
      problem:
        'The project needed to create an online-mall experience with product presentation, account pages, and cart interactions while working without a connected web API.',
      solution:
        'HTML, CSS, and vanilla JavaScript load product JSON, render cards and product details, and manage authentication and cart data through browser localStorage.',
      keyFeatures: [
        'Product listings and detail pages',
        'Sign-up and sign-in forms',
        'Browser-based local cart',
        'JSON product data',
        'Role-specific Python menus',
        'Responsive storefront styling',
      ],
      implementation:
        'Frontend pages use vanilla JavaScript and localStorage; product detail and cart modules share browser state. The Python prototype uses the standard json, os, and uuid libraries with JSON files.',
      decisions: [
        'Vanilla JavaScript keeps the prototype lightweight',
        'JSON makes product data easy to inspect and update',
        'localStorage demonstrates browser persistence without a server',
        'The Python prototype remains separate rather than implying an API that does not exist',
      ],
      challenges: [
        'Keeping frontend pages consistent was handled with shared product data and rendering logic.',
        'Cart and authentication state are isolated in browser storage, matching the prototype scope.',
        'The unfinished checkout is clearly treated as a coming-soon flow rather than a completed feature.',
      ],
      results:
        'The project demonstrates product presentation, browser persistence, page-level interactions, and a separate command-line data model.',
      tech: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Python', 'JSON', 'localStorage', 'Font Awesome'],
      mainImage: storeImg ? {...storeImg, alt: 'MH Mega Mall storefront screenshot'} : undefined,
      repoUrl: 'https://github.com/Hussain-Hakimi/Mh-Mega-mall',
    },
    {
      slug: 'road-accident-dashboard',
      title: 'Road Accident Data Analysis Dashboard',
      category: 'analytics',
      year: '2026',
      featured: false,
      order: 5,
      summary: 'An Excel dashboard for exploring road-accident data through KPIs, charts, pivots, slicers, and timelines.',
      description:
        'The workbook organizes a large road-accident dataset into dashboard, KPI, trend, road-type, road-condition, daylight, and raw-data views.',
      role: 'The repository attributes commits to Hussain Hakimi.',
      problem:
        'The documented challenge was making approximately 307,974 accident records easier to analyze across severity, casualties, trends, environmental conditions, and road types.',
      solution:
        'An Excel Binary Workbook uses charts, pivot tables, slicers, and timeline controls to provide aggregated views of the accident records.',
      keyFeatures: ['KPI summary views', 'Monthly trend analysis', 'Road type and condition breakdowns', 'Daylight analysis', 'Pivot tables, slicers, and timelines', 'Raw dataset included in the workbook'],
      implementation: 'The .xlsb workbook contains the dashboard and raw data areas with spreadsheet-native aggregation.',
      decisions: ['Excel matches the spreadsheet-based analysis format', 'Pivot tables provide reusable aggregation', 'Slicers and timelines make category and period filtering accessible'],
      challenges: ['Large raw data was organized into focused dashboard views.', 'Many analytical dimensions were made explorable through pivot-driven charts and controls.'],
      results: 'The project provides a structured workbook for exploring accident patterns.',
      tech: ['Microsoft Excel', 'Excel Binary Workbook (.xlsb)', 'Pivot Tables', 'Charts', 'Slicers', 'Timeline Controls'],
      mainImage: dashboardImg ? {...dashboardImg, alt: 'Road accident analysis dashboard screenshot'} : undefined,
      repoUrl: 'https://github.com/Hussain-Hakimi/Road_Accident-Dashboard',
    },
  ]

  for (const item of projectItems) {
    const {slug, ...rest} = item
    await upsertBySlug('project', slug, {
      ...rest,
      slug: {_type: 'slug', current: slug},
    })
  }

  // 4. Learning Resources
  const resourceItems = [
    {
      slug: 'csharp-classes',
      title: 'Classes and Objects in C#',
      category: 'C#',
      level: 'Beginner',
      status: 'planned',
      order: 1,
      summary: 'A lesson structure for learning classes, objects, properties, constructors, and methods.',
    },
    {
      slug: 'python-functions',
      title: 'Python Functions',
      category: 'Python',
      level: 'Beginner',
      status: 'planned',
      order: 2,
      summary: 'A lesson structure for function syntax, parameters, return values, and practical exercises.',
    },
    {
      slug: 'sql-basics',
      title: 'SQL Fundamentals',
      category: 'SQL',
      level: 'Beginner',
      status: 'planned',
      order: 3,
      summary: 'A lesson structure for queries, filtering, sorting, and working with relational data.',
    },
  ]

  for (const resItem of resourceItems) {
    const {slug, ...rest} = resItem
    await upsertBySlug('learningResource', slug, {
      ...rest,
      slug: {_type: 'slug', current: slug},
    })
  }

  // 5. Blog Posts (load from legacy.ts if present, or skip if not)
  const legacyPath = path.join(portfolioRoot, 'src', 'data', 'legacy.ts')
  if (fs.existsSync(legacyPath)) {
    const legacyText = fs.readFileSync(legacyPath, 'utf8')
    const postRegex =
      /\{\s*slug:\s*'([^']+)',\s*title:\s*'((?:\\'|[^'])+)',\s*date:\s*'([^']+)',\s*readTime:\s*'([^']+)',\s*language:\s*'(en|fa)'\s+as const,\s*tags:\s*\[([^\]]+)\],\s*excerpt:\s*'((?:\\'|[^'])+)',\s*emoji:\s*'([^']+)',\s*content:\s*`([\s\S]*?)`,\s*\}/g
    let m
    while ((m = postRegex.exec(legacyText)) !== null) {
      const [, slug, rawTitle, date, readTime, language, rawTags, rawExcerpt, emoji, content] = m
      const tags = rawTags
        .split(',')
        .map((t) => t.trim().replace(/^'|'$/g, ''))
        .filter(Boolean)
      await upsertBySlug('blogPost', slug, {
        title: rawTitle.replace(/\\'/g, "'"),
        slug: {_type: 'slug', current: slug},
        publishedAt: new Date(date).toISOString(),
        language,
        tags,
        excerpt: rawExcerpt.replace(/\\'/g, "'"),
        emoji,
        readTime,
        body: markdownToPortableText(content),
      })
    }
  }

  console.log('Sanity migration finished successfully.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
