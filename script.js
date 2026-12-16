/* CampusConnect – College Management Portal (DEMO, frontend only) */
'use strict';

/* =====================================================================
   1. SAMPLE DATA (all fictional) – edit these arrays to change the site
   ===================================================================== */
const SITE_STATS = [ // easy-to-update hero statistics
  { label: 'Total Students', value: 4800, suffix: '+' }, { label: 'Faculty Members', value: 260, suffix: '+' },
  { label: 'Academic Departments', value: 8, suffix: '' }, { label: 'Years of Excellence', value: 28, suffix: '' }
];
const FACULTY = [
  { id: 1, name: 'Dr. R. Subramanian', title: 'Professor & Head', dept: 'cse', qual: 'Ph.D., M.E. (CSE)', exp: 22, spec: ['Distributed Systems', 'Cloud Computing'], research: ['Edge computing', 'Scalable microservices'], edu: ['Ph.D. Computer Science – Sample Institute of Technology', 'M.E. CSE – Sample University', 'B.E. CSE – Sample College'], bio: 'Leads the Computer Science department and mentors research scholars in cloud and distributed systems.' },
  { id: 2, name: 'Dr. S. Meenakshi', title: 'Professor & Head', dept: 'it', qual: 'Ph.D., M.Tech (IT)', exp: 19, spec: ['Web Technologies', 'Information Retrieval'], research: ['Semantic search', 'Web accessibility'], edu: ['Ph.D. Information Technology – Sample University', 'M.Tech IT – Sample Institute', 'B.Tech IT – Sample College'], bio: 'Teaches web engineering and guides student projects on accessible and inclusive web applications.' },
  { id: 3, name: 'Dr. K. Rajesh', title: 'Professor & Head', dept: 'ece', qual: 'Ph.D., M.E. (VLSI)', exp: 20, spec: ['VLSI Design', 'Embedded Systems'], research: ['Low-power circuits', 'IoT sensor nodes'], edu: ['Ph.D. Electronics – Sample Institute', 'M.E. VLSI Design – Sample University', 'B.E. ECE – Sample College'], bio: 'Heads the ECE department and coordinates the VLSI and embedded systems laboratories.' },
  { id: 4, name: 'Dr. P. Lakshmi', title: 'Professor & Head', dept: 'eee', qual: 'Ph.D., M.E. (Power Systems)', exp: 18, spec: ['Power Systems', 'Renewable Energy'], research: ['Smart grids', 'Solar integration'], edu: ['Ph.D. Electrical Engineering – Sample University', 'M.E. Power Systems – Sample Institute', 'B.E. EEE – Sample College'], bio: 'Works on renewable energy integration and mentors the college solar-energy project team.' },
  { id: 5, name: 'Dr. M. Arumugam', title: 'Professor & Head', dept: 'mech', qual: 'Ph.D., M.E. (Thermal)', exp: 24, spec: ['Thermal Engineering', 'CFD'], research: ['Heat transfer', 'Alternative fuels'], edu: ['Ph.D. Mechanical Engineering – Sample Institute', 'M.E. Thermal Engineering – Sample University', 'B.E. Mechanical – Sample College'], bio: 'Experienced mechanical engineering educator with interests in thermal systems and sustainable fuels.' },
  { id: 6, name: 'Dr. V. Saranya', title: 'Professor & Head', dept: 'civil', qual: 'Ph.D., M.E. (Structural)', exp: 16, spec: ['Structural Engineering', 'Green Buildings'], research: ['Sustainable concrete', 'Earthquake-resistant design'], edu: ['Ph.D. Civil Engineering – Sample University', 'M.E. Structural Engineering – Sample Institute', 'B.E. Civil – Sample College'], bio: 'Leads civil engineering and supervises projects on sustainable construction materials.' },
  { id: 7, name: 'Dr. A. Karthikeyan', title: 'Professor & Head', dept: 'aids', qual: 'Ph.D., M.Tech (AI)', exp: 14, spec: ['Machine Learning', 'Data Mining'], research: ['Explainable AI', 'Healthcare analytics'], edu: ['Ph.D. Artificial Intelligence – Sample Institute', 'M.Tech AI – Sample University', 'B.E. CSE – Sample College'], bio: 'Heads AI & Data Science and guides students in applied machine learning projects.' },
  { id: 8, name: 'Dr. N. Fathima', title: 'Professor & Head', dept: 'cyber', qual: 'Ph.D., M.E. (Security)', exp: 15, spec: ['Network Security', 'Cryptography'], research: ['Intrusion detection', 'Privacy-preserving computation'], edu: ['Ph.D. Cyber Security – Sample University', 'M.E. Network Security – Sample Institute', 'B.E. IT – Sample College'], bio: 'Coordinates the cyber security lab and the student Capture-the-Flag training programme.' },
  { id: 9, name: 'Prof. T. Vignesh', title: 'Assistant Professor', dept: 'cse', qual: 'M.E. (CSE)', exp: 7, spec: ['Data Structures', 'Software Engineering'], research: ['Software testing', 'DevOps practices'], edu: ['M.E. CSE – Sample University', 'B.E. CSE – Sample College'], bio: 'Teaches programming fundamentals and mentors the coding club.' },
  { id: 10, name: 'Dr. G. Anitha', title: 'Associate Professor', dept: 'aids', qual: 'Ph.D., M.Tech (Data Science)', exp: 11, spec: ['Big Data', 'Deep Learning'], research: ['Computer vision', 'Time-series forecasting'], edu: ['Ph.D. Data Science – Sample Institute', 'M.Tech Data Science – Sample University', 'B.Tech IT – Sample College'], bio: 'Researches computer vision and supervises capstone projects in deep learning.' }
];
const DEPARTMENTS = [
  { id: 'cse', name: 'Computer Science and Engineering', icon: '💻', hod: 1, text: 'Algorithms, software systems and computing foundations.', intro: 'The department builds strong foundations in programming, systems and algorithms with emphasis on project-based learning.', subjects: ['Data Structures', 'Operating Systems', 'Database Systems', 'Computer Networks', 'Software Engineering'], facilities: ['Programming labs', 'Project incubation room', 'High-speed campus network'] },
  { id: 'it', name: 'Information Technology', icon: '🌐', hod: 2, text: 'Web, mobile and enterprise information systems.', intro: 'IT students learn to design, build and manage information systems for businesses and society.', subjects: ['Web Technologies', 'Cloud Computing', 'Mobile App Development', 'Information Security', 'Data Analytics'], facilities: ['Full-stack development lab', 'Cloud sandbox', 'Mobile testing devices'] },
  { id: 'ece', name: 'Electronics and Communication Engineering', icon: '📡', hod: 3, text: 'Circuits, signals, communication and embedded systems.', intro: 'The department covers electronics, wireless communication and VLSI with hands-on laboratory work.', subjects: ['Analog Circuits', 'Digital Signal Processing', 'Microprocessors', 'Communication Systems', 'VLSI Design'], facilities: ['VLSI & embedded lab', 'Communication lab', 'PCB prototyping unit'] },
  { id: 'eee', name: 'Electrical and Electronics Engineering', icon: '⚡', hod: 4, text: 'Power systems, machines, control and renewable energy.', intro: 'EEE prepares engineers for power generation, electric machines and modern smart-grid technologies.', subjects: ['Electrical Machines', 'Power Systems', 'Control Systems', 'Power Electronics', 'Renewable Energy'], facilities: ['Machines lab', 'Power electronics lab', 'Rooftop solar test bed'] },
  { id: 'mech', name: 'Mechanical Engineering', icon: '⚙️', hod: 5, text: 'Design, manufacturing, thermal and automotive engineering.', intro: 'Mechanical engineering students work with real machines, CAD tools and manufacturing processes.', subjects: ['Engineering Mechanics', 'Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Manufacturing Technology'], facilities: ['CAD/CAM lab', 'Workshop & machine shop', 'Thermal engineering lab'] },
  { id: 'civil', name: 'Civil Engineering', icon: '🏗️', hod: 6, text: 'Structures, construction, surveying and environment.', intro: 'The civil department trains students in structural design, surveying and sustainable construction.', subjects: ['Structural Analysis', 'Surveying', 'Geotechnical Engineering', 'Concrete Technology', 'Environmental Engineering'], facilities: ['Material testing lab', 'Surveying equipment', 'Structural design studio'] },
  { id: 'aids', name: 'Artificial Intelligence and Data Science', icon: '🤖', hod: 7, text: 'Machine learning, data analytics and intelligent systems.', intro: 'The department focuses on machine learning, data engineering and responsible AI with real datasets.', subjects: ['Machine Learning', 'Deep Learning', 'Big Data Analytics', 'Natural Language Processing', 'Data Visualization'], facilities: ['AI & GPU computing lab', 'Data science studio', 'Industry dataset repository'] },
  { id: 'cyber', name: 'Cyber Security', icon: '🔐', hod: 8, text: 'Network defence, cryptography and digital forensics.', intro: 'Students learn to protect systems and data through ethical hacking, cryptography and forensics.', subjects: ['Cryptography', 'Network Security', 'Ethical Hacking', 'Digital Forensics', 'Secure Software Development'], facilities: ['Security operations lab', 'Digital forensics lab', 'Capture-the-Flag arena'] }
];
const COURSES = [
  { id: 1, name: 'B.E. Computer Science and Engineering', degree: 'B.E.', years: 4, dept: 'cse', text: 'Core computing, software development and systems engineering.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 180 },
  { id: 2, name: 'B.Tech Information Technology', degree: 'B.Tech', years: 4, dept: 'it', text: 'Information systems, web, cloud and enterprise applications.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 120 },
  { id: 3, name: 'B.E. Electronics and Communication Engineering', degree: 'B.E.', years: 4, dept: 'ece', text: 'Electronics, communication systems, VLSI and embedded design.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 120 },
  { id: 4, name: 'B.E. Electrical and Electronics Engineering', degree: 'B.E.', years: 4, dept: 'eee', text: 'Electrical machines, power systems and control engineering.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 60 },
  { id: 5, name: 'B.E. Mechanical Engineering', degree: 'B.E.', years: 4, dept: 'mech', text: 'Design, thermal science, manufacturing and automation.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 120 },
  { id: 6, name: 'B.E. Civil Engineering', degree: 'B.E.', years: 4, dept: 'civil', text: 'Structural design, construction management and surveying.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 60 },
  { id: 7, name: 'B.Tech Artificial Intelligence and Data Science', degree: 'B.Tech', years: 4, dept: 'aids', text: 'Machine learning, deep learning and data-driven systems.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 120 },
  { id: 8, name: 'B.E. Cyber Security', degree: 'B.E.', years: 4, dept: 'cyber', text: 'Network defence, cryptography, forensics and secure software.', elig: '10+2 with Physics, Chemistry, Mathematics', intake: 60 },
  { id: 9, name: 'M.E. Computer Science and Engineering', degree: 'M.E.', years: 2, dept: 'cse', text: 'Advanced computing, research methods and thesis project.', elig: 'B.E./B.Tech in a relevant discipline', intake: 18 },
  { id: 10, name: 'M.E. Power Electronics and Drives', degree: 'M.E.', years: 2, dept: 'eee', text: 'Converters, drives and renewable energy interfaces.', elig: 'B.E./B.Tech in EEE or related field', intake: 18 }
];
const STUDENTS = [
  { name: 'Divya Prakash', dept: 'cse', cat: 'Academic Toppers', ach: 'Department topper with 9.6 CGPA', year: '2025–26' },
  { name: 'Aditya Menon', dept: 'eee', cat: 'Academic Toppers', ach: 'University gold medalist, 9.4 CGPA', year: '2024–25' },
  { name: 'Harish Raj', dept: 'it', cat: 'Hackathons', ach: 'Winner, 24-hour Smart Campus Hackathon', year: '2025–26' },
  { name: 'Sneha Iyer', dept: 'aids', cat: 'Hackathons', ach: 'Runner-up, AI for Good Hackathon', year: '2025–26' },
  { name: 'Mohammed Faizal', dept: 'ece', cat: 'Technical Competitions', ach: 'First place, Circuit Design Challenge', year: '2024–25' },
  { name: 'Keerthana S.', dept: 'cyber', cat: 'Technical Competitions', ach: 'Champion, inter-college Capture-the-Flag', year: '2025–26' },
  { name: 'Naveen Kumar', dept: 'mech', cat: 'Sports', ach: 'Gold medal, 400 m inter-college athletics', year: '2025–26' },
  { name: 'Priyanka M.', dept: 'civil', cat: 'Sports', ach: 'Captain, state-level women’s kabaddi team', year: '2024–25' },
  { name: 'Tamil Selvi', dept: 'it', cat: 'Clubs & Associations', ach: 'President, Coding Club (200+ members)', year: '2025–26' },
  { name: 'Rohit Anand', dept: 'cse', cat: 'Clubs & Associations', ach: 'Lead, Robotics & IoT Association', year: '2025–26' }
];
// offset = days from today (so there are always upcoming and past events)
const EVENTS = [
  { id: 1, title: 'TechNova Technical Symposium', offset: 21, venue: 'Main Auditorium', icon: '🚀', colors: ['#143a7b', '#60a5fa'], desc: 'A two-day symposium with paper presentations, project expos and technical quizzes.', details: 'Open to all departments. Includes keynote talks, a project expo and inter-department technical quizzes. Certificates for participants.' },
  { id: 2, title: 'CodeSprint Coding Competition', offset: 9, venue: 'Computer Lab Block', icon: '💻', colors: ['#0f766e', '#5eead4'], desc: 'A three-round competitive programming contest for UG students.', details: 'Round 1: online aptitude. Round 2: problem solving. Round 3: live coding. Prizes for the top three teams.' },
  { id: 3, title: 'Kalaivizha Cultural Fest', offset: 45, venue: 'Open Air Theatre', icon: '🎭', colors: ['#be185d', '#f9a8d4'], desc: 'Music, dance, drama and art competitions with guest performances.', details: 'Inter-department competitions in music, dance, drama and fine arts, followed by an evening performance.' },
  { id: 4, title: 'IoT Workshop with Arduino', offset: 5, venue: 'Electronics Lab', icon: '🛠️', colors: ['#b45309', '#fcd34d'], desc: 'Hands-on one-day workshop on sensors and microcontrollers.', details: 'Participants build a simple sensor-based project. Kits are provided; bring your own laptop.' },
  { id: 5, title: 'Guest Lecture: Careers in Cyber Security', offset: 14, venue: 'Seminar Hall', icon: '🎤', colors: ['#4338ca', '#a5b4fc'], desc: 'An industry speaker discusses cyber security roles and skills.', details: 'A fictional industry expert shares career paths, certifications and portfolio tips followed by Q&A.' },
  { id: 6, title: 'Inter-Department Sports Day', offset: -40, venue: 'College Sports Ground', icon: '🏅', colors: ['#15803d', '#86efac'], desc: 'Athletics, cricket, volleyball and kabaddi competitions.', details: 'The Mechanical Engineering team won the overall trophy (sample result).' },
  { id: 7, title: 'Full-Stack Web Development Workshop', offset: -18, venue: 'IT Seminar Hall', icon: '🧑‍💻', colors: ['#0369a1', '#7dd3fc'], desc: 'Two-day workshop on HTML, CSS, JavaScript and APIs.', details: 'Students built and deployed a small web app. Materials were shared after the workshop.' },
  { id: 8, title: 'Guest Lecture: The Future of AI', offset: -10, venue: 'Main Auditorium', icon: '🤖', colors: ['#6d28d9', '#c4b5fd'], desc: 'A talk on emerging trends in artificial intelligence.', details: 'The lecture covered generative AI, responsible AI practices and learning paths for students.' }
];
const NOTICES = [
  { id: 1, title: 'End-Semester Examination Schedule', cat: 'Examination', ago: 2, text: 'The timetable for end-semester examinations has been published.', full: 'The end-semester examinations will be held as per the timetable displayed on the department notice boards. Students must carry their ID card and hall ticket. (Sample notice)' },
  { id: 2, title: 'Semester Registration Open', cat: 'Registration', ago: 4, text: 'Register for the upcoming semester before the due date.', full: 'All continuing students must complete semester course registration through their department coordinators. Late registration may attract a fine. (Sample notice)' },
  { id: 3, title: 'Placement Training Programme', cat: 'Placement', ago: 6, text: 'Aptitude and soft-skills training for final-year students.', full: 'A four-week training programme covering aptitude, communication skills and mock interviews begins soon. Attendance is mandatory for final-year students. (Sample notice)' },
  { id: 4, title: 'Holiday Announcement', cat: 'Holiday', ago: 9, text: 'The college will remain closed for a festival holiday.', full: 'The college will be closed on the occasion of a festival holiday. Regular classes resume on the next working day. (Sample notice)' },
  { id: 5, title: 'Workshop Registration Deadline', cat: 'Workshop', ago: 12, text: 'Last date to register for the IoT workshop is approaching.', full: 'Interested students should register through the Events section. Seats are limited and allotted on a first-come basis. (Sample notice)' },
  { id: 6, title: 'Annual Day & College Events Calendar', cat: 'Events', ago: 15, text: 'The calendar of upcoming college events has been released.', full: 'The events calendar includes the technical symposium, cultural fest and sports meet. Volunteers may contact the student council. (Sample notice)' },
  { id: 7, title: 'Library Timing Revision', cat: 'General', ago: 21, text: 'The central library will stay open longer during exam weeks.', full: 'During examination weeks the library will remain open until 8:00 PM on weekdays. Please carry your ID card. (Sample notice)' },
  { id: 8, title: 'Scholarship Application Reminder', cat: 'Registration', ago: 28, text: 'Eligible students can apply for merit scholarships.', full: 'Merit scholarship applications must be submitted to the administrative office with the required documents. (Sample notice)' }
];
const GALLERY = [
  { cat: 'Campus', label: 'Main Academic Block', icon: '🏛️', colors: ['#143a7b', '#93c5fd'] }, { cat: 'Campus', label: 'Garden Walkway', icon: '🌳', colors: ['#15803d', '#bbf7d0'] },
  { cat: 'Classrooms', label: 'Smart Classroom', icon: '🧑‍🏫', colors: ['#0369a1', '#7dd3fc'] }, { cat: 'Classrooms', label: 'Seminar Hall', icon: '🎓', colors: ['#4338ca', '#c7d2fe'] },
  { cat: 'Laboratories', label: 'Electronics Laboratory', icon: '🔬', colors: ['#0f766e', '#99f6e4'] }, { cat: 'Laboratories', label: 'Computer Laboratory', icon: '🖥️', colors: ['#1e3a8a', '#93c5fd'] },
  { cat: 'Library', label: 'Central Library', icon: '📚', colors: ['#92400e', '#fcd34d'] }, { cat: 'Library', label: 'Digital Reading Room', icon: '📖', colors: ['#7c2d12', '#fdba74'] },
  { cat: 'Sports', label: 'Cricket Ground', icon: '🏏', colors: ['#166534', '#86efac'] }, { cat: 'Sports', label: 'Indoor Stadium', icon: '🏀', colors: ['#c2410c', '#fed7aa'] },
  { cat: 'Cultural Events', label: 'Cultural Night', icon: '🎭', colors: ['#be185d', '#fbcfe8'] }, { cat: 'Cultural Events', label: 'Dance Performance', icon: '💃', colors: ['#7e22ce', '#e9d5ff'] }
];
const FAQS = [
  ['How do I apply for admission?', 'Fill the enquiry form on this page; in a real college you would then follow the official application and counselling process. This demo does not submit anything.'],
  ['What are the eligibility criteria for B.E./B.Tech?', 'Candidates should have passed 10+2 with Physics, Chemistry and Mathematics (sample criteria).'],
  ['Is hostel accommodation available?', 'Yes, separate hostels for boys and girls are available (sample information).'],
  ['Are scholarships offered?', 'Merit and need-based scholarships are available for eligible students (sample information).'],
  ['Can I visit the campus?', 'Campus visits can be arranged on working days by contacting the admission office (sample information).'],
  ['Is this a real college website?', 'No. CampusConnect is a fictional frontend demonstration created for learning.']
];
const ADMISSION = {
  steps: ['Check eligibility for your preferred programme', 'Submit the online enquiry or application form', 'Upload / bring academic certificates for verification', 'Attend counselling and choose your department', 'Pay the fees and confirm your admission'],
  eligibility: ['B.E./B.Tech: 10+2 with Physics, Chemistry and Mathematics', 'Lateral entry: Diploma in a relevant engineering branch', 'M.E.: B.E./B.Tech in a relevant discipline', 'Entrance / counselling rules apply as per sample policy'],
  dates: [['Applications open', '1 March'], ['Last date to apply', '31 May'], ['Counselling begins', '15 June'], ['Classes commence', '1 August']]
};
const DEGREES = ['B.E.', 'B.Tech', 'M.E.'];
const NOTICE_CATS = ['Examination', 'Registration', 'Placement', 'Holiday', 'Workshop', 'Events', 'General'];
const STUDENT_CATS = ['Academic Toppers', 'Hackathons', 'Technical Competitions', 'Sports', 'Clubs & Associations'];
const GALLERY_CATS = ['Campus', 'Classrooms', 'Laboratories', 'Library', 'Sports', 'Cultural Events'];
const KEYS = { theme: 'campusconnect-theme', regs: 'campusconnect-registrations', enq: 'campusconnect-enquiries' };

/* =====================================================================
   2. STATE + HELPERS
   ===================================================================== */
const state = {
  courses: { search: '', dept: 'All', degree: 'All' }, faculty: 'All', students: 'All', events: { status: 'All', search: '' },
  notices: { search: '', cat: 'All' }, gallery: 'All', lb: { list: [], i: 0 }, openNotices: new Set(), registrations: [], lastFocus: null
};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const deptOf = id => DEPARTMENTS.find(d => d.id === id);
const facultyOf = id => FACULTY.find(f => f.id === id);
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const dayOffset = n => { const d = today(); d.setDate(d.getDate() + n); return d; };
const fmtDate = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const eventDate = e => dayOffset(e.offset);
const eventStatus = e => (e.offset >= 0 ? 'Upcoming' : 'Past');

const artCache = new Map();
function art({ icon, colors = ['#143a7b', '#93c5fd'], text = '', circle = false, w = 400, h = 300 }) { // generated placeholder image (data URI)
  const key = `${icon}|${colors}|${text}|${circle}`; if (artCache.has(key)) return artCache.get(key);
  const [a, b] = colors, body = circle
    ? `<circle cx="${w / 2}" cy="${h / 2 - 20}" r="62" fill="#fff" opacity=".92"/><path d="M${w / 2 - 120} ${h}c0-80 55-115 120-115s120 35 120 115z" fill="#fff" opacity=".92"/><text x="${w / 2}" y="${h / 2 - 4}" font-size="46" font-family="Arial" font-weight="700" text-anchor="middle" fill="${a}">${esc(text)}</text>`
    : `<circle cx="${w * .85}" cy="${h * .2}" r="90" fill="#fff" opacity=".12"/><circle cx="${w * .1}" cy="${h * .95}" r="110" fill="#fff" opacity=".1"/><text x="${w / 2}" y="${h / 2 + 40}" font-size="120" text-anchor="middle">${icon}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/>${body}</svg>`;
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`; artCache.set(key, uri); return uri;
}
const DEPT_COLORS = { cse: ['#1d4ed8', '#93c5fd'], it: ['#0891b2', '#a5f3fc'], ece: ['#7c3aed', '#c4b5fd'], eee: ['#d97706', '#fde68a'], mech: ['#475569', '#cbd5e1'], civil: ['#b45309', '#fed7aa'], aids: ['#be185d', '#fbcfe8'], cyber: ['#0f766e', '#99f6e4'] };
const initials = n => n.replace(/^(Dr|Prof)\.\s*/, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const avatar = (name, dept) => art({ circle: true, text: initials(name), colors: DEPT_COLORS[dept] || ['#143a7b', '#93c5fd'] });
const FALLBACK = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#dbe5f2"/><text x="200" y="180" font-size="90" text-anchor="middle">🎓</text></svg>')}`;
document.addEventListener('error', e => { const t = e.target; if (t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = '1'; t.src = FALLBACK; } }, true); // missing images → fallback

function chips(container, items, active, onPick) { // reusable filter-chip builder
  container.replaceChildren();
  ['All', ...items].forEach(it => {
    const b = document.createElement('button'); b.type = 'button'; b.className = `chip${it === active ? ' active' : ''}`; b.textContent = it; b.setAttribute('aria-pressed', String(it === active));
    b.addEventListener('click', () => onPick(it)); container.append(b);
  });
}
const emptyState = (icon, msg) => `<div class="empty"><div class="big">${icon}</div><h3>${esc(msg)}</h3><p class="muted small">Try a different search or reset the filters.</p></div>`;
function fillSelect(sel, items, placeholder) { sel.replaceChildren(new Option(placeholder, '')); items.forEach(([v, t]) => sel.append(new Option(t, v))); }

function showNotification(msg, type = 'success') {
  const t = document.createElement('div'); t.className = `toast ${type}`; t.textContent = msg; $('toasts').append(t); setTimeout(() => t.remove(), 3200);
}

/* ---- localStorage (safe) ---- */
const store = { get(k, fb) { try { const r = localStorage.getItem(k); return r === null ? fb : JSON.parse(r); } catch { return fb; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* blocked */ } } };
function saveThemePreference(t) { store.set(KEYS.theme, t); }
function loadThemePreference() {
  const saved = store.get(KEYS.theme, null);
  return saved === 'dark' || saved === 'light' ? saved : (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}
function applyTheme(t) { document.documentElement.dataset.theme = t; $('themeBtn').textContent = t === 'dark' ? '☀️' : '🌙'; }
function toggleTheme() { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(t); saveThemePreference(t); }
function loadRegistrations() { const r = store.get(KEYS.regs, []); state.registrations = (Array.isArray(r) ? r : []).filter(x => x && Number.isInteger(x.eventId) && typeof x.email === 'string'); }

/* =====================================================================
   3. MODAL + FORM VALIDATION (reusable)
   ===================================================================== */
function openModal(html) {
  state.lastFocus = document.activeElement; $('modalBody').innerHTML = html; $('modal').hidden = false; document.body.style.overflow = 'hidden'; $('modalClose').focus();
}
function closeModal() { if ($('modal').hidden) return; $('modal').hidden = true; $('modalBody').innerHTML = ''; document.body.style.overflow = ''; state.lastFocus?.focus?.(); }

const RULES = { // field validators – return '' when valid, otherwise a helpful message
  name: v => (/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v) ? '' : 'Enter your full name (letters only, min 2 characters).'),
  email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'),
  phone: v => (/^[6-9]\d{9}$/.test(v) ? '' : 'Enter a valid 10-digit mobile number starting with 6–9.'),
  select: v => (v ? '' : 'Please choose an option.'),
  text: v => (v.length >= 3 ? '' : 'Please fill this field (min 3 characters).'),
  message: v => (v.length >= 10 ? '' : 'Message must be at least 10 characters.')
};
function validateForm(form, map) { // map: { fieldName: ruleName }
  let first = null;
  Object.entries(map).forEach(([field, rule]) => {
    const el = form.elements[field], err = RULES[rule](el.value.trim()), label = el.closest('label');
    label.classList.toggle('invalid', !!err); label.querySelector('.err').textContent = err; if (err && !first) first = el;
  });
  if (first) first.focus(); return !first;
}
const clearErrors = form => { form.querySelectorAll('label.invalid').forEach(l => l.classList.remove('invalid')); form.querySelectorAll('.err').forEach(e => { e.textContent = ''; }); };
const liveValidate = (form, map) => form.addEventListener('focusout', e => { const r = map[e.target.name]; if (r && e.target.value !== '') { const err = RULES[r](e.target.value.trim()), l = e.target.closest('label'); l.classList.toggle('invalid', !!err); l.querySelector('.err').textContent = err; } });

/* =====================================================================
   4. RENDER: HERO, DEPARTMENTS, COURSES
   ===================================================================== */
function renderStats() {
  $('statGrid').innerHTML = SITE_STATS.map((s, i) => `<div class="stat"><b data-count="${s.value}" data-suffix="${esc(s.suffix)}" id="stat${i}">0</b><span>${esc(s.label)}</span></div>`).join('');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  SITE_STATS.forEach((s, i) => {
    const el = $(`stat${i}`), end = s.value, t0 = performance.now(), dur = 1200;
    if (reduce) { el.textContent = end.toLocaleString('en-IN') + s.suffix; return; }
    const step = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * p).toLocaleString('en-IN') + (p === 1 ? s.suffix : ''); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function renderDepartments() {
  const grid = $('deptGrid');
  grid.innerHTML = DEPARTMENTS.map(d => `<article class="card tile"><div class="t-ico" aria-hidden="true">${d.icon}</div><h3>${esc(d.name)}</h3><p>${esc(d.text)}</p>
    <span class="meta">Head: <b>${esc(facultyOf(d.hod).name)}</b></span><span class="meta"><b>${COURSES.filter(c => c.dept === d.id).length}</b> programme(s)</span>
    <button class="btn btn-outline btn-sm" data-dept="${d.id}">View Details</button></article>`).join('');
}
function openDepartmentModal(id) {
  const d = deptOf(id); if (!d) return; const progs = COURSES.filter(c => c.dept === id), staff = FACULTY.filter(f => f.dept === id);
  openModal(`<div class="m-head"><div class="t-ico">${d.icon}</div><div><h2 id="modalTitle">${esc(d.name)}</h2><span class="meta">Head of Department: <b>${esc(facultyOf(d.hod).name)}</b></span></div></div>
    <p class="muted">${esc(d.intro)}</p>
    <div class="m-sec"><h3>Programs offered</h3><ul class="m-list">${progs.map(c => `<li>${esc(c.name)} (${c.years} years)</li>`).join('')}</ul></div>
    <div class="m-sec"><h3>Key subjects</h3><div class="m-chips">${d.subjects.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div></div>
    <div class="m-sec"><h3>Department facilities</h3><ul class="m-list">${d.facilities.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
    <div class="m-sec"><h3>Faculty</h3>${staff.map(f => `<div class="mini"><img src="${avatar(f.name, f.dept)}" alt=""><div><b>${esc(f.name)}</b><br><span class="meta">${esc(f.title)} · ${esc(f.qual)}</span></div></div>`).join('')}</div>
    <p class="tiny muted">Fictional demonstration information.</p>`);
}

function filterCourses() {
  const { search, dept, degree } = state.courses, q = search.trim().toLowerCase();
  return COURSES.filter(c => (dept === 'All' || c.dept === dept) && (degree === 'All' || c.degree === degree) && (!q || `${c.name} ${c.text} ${deptOf(c.dept).name}`.toLowerCase().includes(q)));
}
function renderCourses() {
  const list = filterCourses(); $('courseCount').textContent = `Showing ${list.length} of ${COURSES.length} courses`;
  $('courseGrid').innerHTML = list.length ? list.map(c => `<article class="card tile"><span class="tag gold">${esc(c.degree)}</span><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p>
    <span class="meta">⏱ <b>${c.years} Years</b> · 🏛 ${esc(deptOf(c.dept).name)}</span><button class="btn btn-outline btn-sm" data-course="${c.id}">View Details</button></article>`).join('') : emptyState('🔎', 'No courses match your search');
}
function openCourseModal(id) {
  const c = COURSES.find(x => x.id === id); if (!c) return;
  openModal(`<h2 id="modalTitle">${esc(c.name)}</h2><span class="tag gold">${esc(c.degree)}</span><p class="muted m-sec">${esc(c.text)}</p>
    <div class="m-grid"><div><b>Duration</b>${c.years} Years</div><div><b>Department</b>${esc(deptOf(c.dept).name)}</div><div><b>Eligibility</b>${esc(c.elig)}</div><div><b>Sample intake</b>${c.intake} seats</div></div>
    <div class="btn-row"><button class="btn btn-gold" data-enquire="${c.dept}">Enquire About This Course</button></div><p class="tiny muted m-sec">Fictional demonstration information.</p>`);
}
function resetCourseFilters() { state.courses = { search: '', dept: 'All', degree: 'All' }; $('courseSearch').value = ''; $('courseDept').value = 'All'; $('courseDegree').value = 'All'; renderCourses(); }

/* =====================================================================
   5. RENDER: FACULTY, STUDENTS
   ===================================================================== */
function filterFaculty() { return state.faculty === 'All' ? FACULTY : FACULTY.filter(f => f.dept === state.faculty); }
function renderFaculty() {
  chips($('facultyChips'), DEPARTMENTS.map(d => d.id), state.faculty, id => { state.faculty = id; renderFaculty(); });
  [...$('facultyChips').children].forEach(b => { if (b.textContent !== 'All') b.textContent = deptOf(b.textContent).name.replace('Engineering', 'Eng.').replace('Artificial Intelligence and Data Science', 'AI & Data Science').replace('Electronics and Communication', 'ECE').replace('Electrical and Electronics', 'EEE').replace('Computer Science and', 'CSE &').replace('Information Technology', 'IT'); });
  const list = filterFaculty(); $('facultyCount').textContent = `Showing ${list.length} faculty member(s)`;
  $('facultyGrid').innerHTML = list.length ? list.map(f => `<article class="card person"><img src="${avatar(f.name, f.dept)}" alt="Portrait placeholder of ${esc(f.name)}" loading="lazy"><div class="p-body">
    <h3>${esc(f.name)}</h3><span class="meta"><b>${esc(f.title)}</b></span><span class="meta">${esc(deptOf(f.dept).name)}</span><span class="meta">${esc(f.qual)} · ${f.exp} yrs experience</span>
    <button class="btn btn-outline btn-sm" data-faculty="${f.id}">View Profile</button></div></article>`).join('') : emptyState('👩‍🏫', 'No faculty found');
}
function openFacultyModal(id) {
  const f = facultyOf(id); if (!f) return;
  openModal(`<div class="m-head"><img src="${avatar(f.name, f.dept)}" alt=""><div><h2 id="modalTitle">${esc(f.name)}</h2><span class="meta">${esc(f.title)} · ${esc(deptOf(f.dept).name)}</span></div></div>
    <p class="muted">${esc(f.bio)}</p><div class="m-grid"><div><b>Department</b>${esc(deptOf(f.dept).name)}</div><div><b>Experience</b>${f.exp} years</div></div>
    <div class="m-sec"><h3>Educational qualifications</h3><ul class="m-list">${f.edu.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>
    <div class="m-sec"><h3>Areas of specialization</h3><div class="m-chips">${f.spec.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div></div>
    <div class="m-sec"><h3>Research interests</h3><ul class="m-list">${f.research.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div><p class="tiny muted">Fictional profile for demonstration.</p>`);
}
function filterStudentAchievements() { return state.students === 'All' ? STUDENTS : STUDENTS.filter(s => s.cat === state.students); }
function renderStudents() {
  chips($('studentChips'), STUDENT_CATS, state.students, c => { state.students = c; renderStudents(); });
  const list = filterStudentAchievements(); $('studentCount').textContent = `Showing ${list.length} achievement(s)`;
  $('studentGrid').innerHTML = list.length ? list.map(s => `<article class="card person"><img src="${avatar(s.name, s.dept)}" alt="Avatar of ${esc(s.name)}" loading="lazy"><div class="p-body">
    <span class="tag gold">${esc(s.cat)}</span><h3>${esc(s.name)}</h3><span class="meta">${esc(deptOf(s.dept).name)}</span><p class="ach">${esc(s.ach)}</p><span class="meta">Academic year ${esc(s.year)}</span></div></article>`).join('') : emptyState('🏆', 'No achievements in this category');
}

/* =====================================================================
   6. RENDER: EVENTS (+ registration)
   ===================================================================== */
function filterEvents() {
  const { status, search } = state.events, q = search.trim().toLowerCase();
  return EVENTS.filter(e => (status === 'All' || eventStatus(e) === status) && (!q || `${e.title} ${e.venue} ${e.desc}`.toLowerCase().includes(q))).sort((a, b) => (eventStatus(a) === eventStatus(b) ? Math.abs(a.offset) - Math.abs(b.offset) : eventStatus(a) === 'Upcoming' ? -1 : 1));
}
const isRegistered = id => state.registrations.some(r => r.eventId === id);
function renderEvents() {
  chips($('eventChips'), ['Upcoming', 'Past'], state.events.status, s => { state.events.status = s; renderEvents(); });
  const list = filterEvents(); $('eventCount').textContent = `Showing ${list.length} of ${EVENTS.length} events`;
  $('eventGrid').innerHTML = list.length ? list.map(e => { const up = eventStatus(e) === 'Upcoming';
    return `<article class="card event"><img src="${art({ icon: e.icon, colors: e.colors, w: 480, h: 270 })}" alt="Illustration for ${esc(e.title)}" loading="lazy"><div class="p-body">
    <span class="tag ${up ? 'up' : 'past'}">${eventStatus(e)}</span>${isRegistered(e.id) ? '<span class="tag gold">✓ Registered (demo)</span>' : ''}<h3>${esc(e.title)}</h3>
    <span class="meta">📅 <b>${fmtDate(eventDate(e))}</b> · 📍 ${esc(e.venue)}</span><p class="small muted">${esc(e.desc)}</p><button class="btn btn-outline btn-sm" data-event="${e.id}">View Details</button></div></article>`; }).join('') : emptyState('📅', 'No events found');
}
function openEventModal(id) {
  const e = EVENTS.find(x => x.id === id); if (!e) return; const up = eventStatus(e) === 'Upcoming', done = isRegistered(id);
  const form = !up ? '<p class="muted m-sec">This event has finished, so registration is closed.</p>' : done ? '<p class="ok-msg">✓ You are registered for this event (saved in this browser only – demo).</p>' :
    `<div class="m-sec"><h3>Register for this event (demo)</h3><form id="regForm" data-event="${id}" novalidate>
      <label>Full Name *<input name="rname" autocomplete="name"><small class="err"></small></label>
      <label>Email *<input name="remail" type="email" autocomplete="email"><small class="err"></small></label>
      <label>Phone *<input name="rphone" type="tel" inputmode="numeric" maxlength="10"><small class="err"></small></label>
      <label>Department *<select name="rdept">${'<option value="">Select department</option>' + DEPARTMENTS.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select><small class="err"></small></label>
      <button class="btn btn-gold block" type="submit">Register</button></form><p class="tiny muted">Frontend demo – registration is saved only in your browser, not sent to any college.</p></div>`;
  openModal(`<img class="m-banner" src="${art({ icon: e.icon, colors: e.colors, w: 640, h: 260 })}" alt="" style="width:100%;border-radius:14px;margin-bottom:14px"><span class="tag ${up ? 'up' : 'past'}">${eventStatus(e)}</span>
    <h2 id="modalTitle">${esc(e.title)}</h2><div class="m-grid"><div><b>Date</b>${fmtDate(eventDate(e))}</div><div><b>Venue</b>${esc(e.venue)}</div></div>
    <p class="muted">${esc(e.desc)}</p><p class="muted">${esc(e.details)}</p><div id="regArea">${form}</div>`);
  const f = $('regForm'); if (f) liveValidate(f, { rname: 'name', remail: 'email', rphone: 'phone', rdept: 'select' });
}
function handleEventRegistration(ev) {
  ev.preventDefault(); const f = ev.target, id = Number(f.dataset.event);
  if (!validateForm(f, { rname: 'name', remail: 'email', rphone: 'phone', rdept: 'select' })) return showNotification('Please correct the highlighted fields.', 'error');
  const email = f.elements.remail.value.trim().toLowerCase();
  if (state.registrations.some(r => r.eventId === id && r.email === email)) return showNotification('This email is already registered for the event.', 'error');
  state.registrations.push({ eventId: id, name: f.elements.rname.value.trim(), email, phone: f.elements.rphone.value.trim(), dept: f.elements.rdept.value, at: new Date().toISOString() });
  store.set(KEYS.regs, state.registrations); renderEvents();
  $('regArea').innerHTML = `<p class="ok-msg" role="status">✓ Thank you! Your registration was saved in this demo (stored in your browser only – not sent to any college system).</p>`;
  showNotification('Demo registration saved');
}

/* =====================================================================
   7. RENDER: NOTICES, ADMISSION, GALLERY
   ===================================================================== */
function searchNotices(list, q) { q = q.trim().toLowerCase(); return q ? list.filter(n => `${n.title} ${n.text} ${n.cat}`.toLowerCase().includes(q)) : list; }
function renderNotices() {
  chips($('noticeChips'), NOTICE_CATS, state.notices.cat, c => { state.notices.cat = c; renderNotices(); });
  const latest = Math.min(...NOTICES.map(n => n.ago));
  const list = searchNotices(NOTICES.filter(n => state.notices.cat === 'All' || n.cat === state.notices.cat), state.notices.search).sort((a, b) => a.ago - b.ago);
  $('noticeList').innerHTML = list.length ? list.map(n => { const open = state.openNotices.has(n.id), d = dayOffset(-n.ago);
    return `<article class="card n-item${n.ago === latest ? ' latest' : ''}"><div class="n-head"><h3>${esc(n.title)}</h3>${n.ago === latest ? '<span class="tag gold">★ Latest</span>' : n.ago <= 7 ? '<span class="tag up">New</span>' : ''}
      <span class="tag">${esc(n.cat)}</span><span class="n-date">${fmtDate(d)}</span></div><p class="muted">${esc(n.text)}</p>${open ? `<p class="n-full">${esc(n.full)}</p>` : ''}
      <button class="link-btn" data-notice="${n.id}" aria-expanded="${open}">${open ? 'Show Less' : 'Read More'}</button></article>`; }).join('') : emptyState('📢', 'No notices found');
}
function renderAdmission() {
  $('stepList').innerHTML = ADMISSION.steps.map(s => `<li>${esc(s)}</li>`).join(''); $('eligList').innerHTML = ADMISSION.eligibility.map(s => `<li>${esc(s)}</li>`).join('');
  $('dateRows').innerHTML = ADMISSION.dates.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('');
  $('admCourses').textContent = COURSES.map(c => c.name).join(' · ');
  $('faqList').innerHTML = FAQS.map(([q, a], i) => `<div class="faq-item"><button class="faq-q" aria-expanded="false" aria-controls="faq${i}" data-faq="${i}">${esc(q)}</button><div class="faq-a" id="faq${i}" hidden>${esc(a)}</div></div>`).join('');
}
function toggleFaq(btn) { const open = btn.getAttribute('aria-expanded') === 'true'; btn.setAttribute('aria-expanded', String(!open)); $(btn.getAttribute('aria-controls')).hidden = open; }
function handleAdmissionEnquiry(ev) {
  ev.preventDefault(); const f = ev.target, map = { ename: 'name', eemail: 'email', ephone: 'phone', edept: 'select', equal: 'select', emsg: 'message' };
  $('enqOk').hidden = true; if (!validateForm(f, map)) return showNotification('Please correct the highlighted fields.', 'error');
  const list = store.get(KEYS.enq, []); const arr = Array.isArray(list) ? list : [];
  arr.unshift({ name: f.elements.ename.value.trim(), dept: f.elements.edept.value, at: new Date().toISOString() }); store.set(KEYS.enq, arr.slice(0, 20));
  $('enqOk').textContent = `✓ Thank you, ${f.elements.ename.value.trim()}! Your enquiry was recorded in this demo only – no application was sent to a real college.`; $('enqOk').hidden = false;
  f.reset(); showNotification('Enquiry recorded (demo)');
}
function renderGallery() {
  chips($('galleryChips'), GALLERY_CATS, state.gallery, c => { state.gallery = c; renderGallery(); });
  const list = state.gallery === 'All' ? GALLERY : GALLERY.filter(g => g.cat === state.gallery);
  $('galleryGrid').innerHTML = list.map((g, i) => `<button class="g-item" data-gi="${i}" aria-label="View ${esc(g.label)}"><img src="${art({ icon: g.icon, colors: g.colors })}" alt="${esc(g.label)}" loading="lazy"><span>${esc(g.label)}</span></button>`).join('');
  state.lb.list = list;
}
function showLightbox(i) {
  const list = state.lb.list; if (!list.length) return; state.lb.i = (i + list.length) % list.length; const g = list[state.lb.i];
  $('lbImg').src = art({ icon: g.icon, colors: g.colors, w: 800, h: 600 }); $('lbImg').alt = g.label; $('lbCap').textContent = `${g.label} · ${g.cat} (${state.lb.i + 1}/${list.length})`;
  $('lightbox').hidden = false; document.body.style.overflow = 'hidden'; $('lbClose').focus();
}
function closeLightbox() { $('lightbox').hidden = true; document.body.style.overflow = ''; }

function handleContact(ev) {
  ev.preventDefault(); const f = ev.target; $('contactOk').hidden = true;
  if (!validateForm(f, { cname: 'name', cemail: 'email', csubject: 'text', cmsg: 'message' })) return showNotification('Please correct the highlighted fields.', 'error');
  f.reset(); $('contactOk').hidden = false; showNotification('Message recorded (demo)');
}

/* =====================================================================
   8. NAVIGATION, EVENTS, INIT
   ===================================================================== */
function updateActiveLink() {
  const ids = ['home', 'about', 'departments', 'courses', 'faculty', 'students', 'events', 'notices', 'admission', 'gallery', 'contact'], y = window.scrollY + 130; let cur = 'home';
  ids.forEach(id => { if ($(id).offsetTop <= y) cur = id; });
  document.querySelectorAll('.nav-links a[data-sec]').forEach(a => a.classList.toggle('active', a.dataset.sec === cur));
  document.querySelector('.dropdown').classList.toggle('active', document.querySelector('.dropdown').dataset.group.split(' ').includes(cur));
  $('toTop').hidden = window.scrollY < 500; $('navbar').classList.toggle('scrolled', window.scrollY > 10);
}
function bindEvents() {
  const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
  on('deptGrid', 'click', e => { const b = e.target.closest('[data-dept]'); if (b) openDepartmentModal(b.dataset.dept); });
  on('courseGrid', 'click', e => { const b = e.target.closest('[data-course]'); if (b) openCourseModal(+b.dataset.course); });
  on('facultyGrid', 'click', e => { const b = e.target.closest('[data-faculty]'); if (b) openFacultyModal(+b.dataset.faculty); });
  on('eventGrid', 'click', e => { const b = e.target.closest('[data-event]'); if (b) openEventModal(+b.dataset.event); });
  on('modalBody', 'click', e => { const b = e.target.closest('[data-enquire]'); if (b) { closeModal(); $('enqDept').value = b.dataset.enquire; $('admission').scrollIntoView(); } });
  on('modalBody', 'submit', e => { if (e.target.id === 'regForm') handleEventRegistration(e); });
  on('courseSearch', 'input', e => { state.courses.search = e.target.value; renderCourses(); });
  on('courseDept', 'change', e => { state.courses.dept = e.target.value; renderCourses(); });
  on('courseDegree', 'change', e => { state.courses.degree = e.target.value; renderCourses(); });
  on('courseReset', 'click', resetCourseFilters);
  on('eventSearch', 'input', e => { state.events.search = e.target.value; renderEvents(); });
  on('noticeSearch', 'input', e => { state.notices.search = e.target.value; renderNotices(); });
  on('noticeList', 'click', e => { const b = e.target.closest('[data-notice]'); if (!b) return; const id = +b.dataset.notice; state.openNotices.has(id) ? state.openNotices.delete(id) : state.openNotices.add(id); renderNotices(); });
  on('faqList', 'click', e => { const b = e.target.closest('[data-faq]'); if (b) toggleFaq(b); });
  on('galleryGrid', 'click', e => { const b = e.target.closest('[data-gi]'); if (b) showLightbox(+b.dataset.gi); });
  on('lbClose', 'click', closeLightbox); on('lbPrev', 'click', () => showLightbox(state.lb.i - 1)); on('lbNext', 'click', () => showLightbox(state.lb.i + 1));
  on('lightbox', 'click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
  on('enquiryForm', 'submit', handleAdmissionEnquiry); on('contactForm', 'submit', handleContact);
  liveValidate($('enquiryForm'), { ename: 'name', eemail: 'email', ephone: 'phone', edept: 'select', equal: 'select', emsg: 'message' });
  liveValidate($('contactForm'), { cname: 'name', cemail: 'email', csubject: 'text', cmsg: 'message' });
  on('readMore', 'click', e => { const box = $('aboutMore'), open = box.hidden; box.hidden = !open; e.target.textContent = open ? 'Show Less' : 'Read More'; e.target.setAttribute('aria-expanded', String(open)); });
  on('modalClose', 'click', closeModal); on('modal', 'mousedown', e => { if (e.target.id === 'modal') closeModal(); });
  on('themeBtn', 'click', toggleTheme);
  const nav = $('navLinks'), menu = $('menuBtn'), drop = $('acadDrop'), dropBtn = drop.querySelector('.drop-btn');
  const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', String(o)); menu.textContent = o ? '✕' : '☰'; };
  const setDrop = o => { drop.classList.toggle('open', o); dropBtn.setAttribute('aria-expanded', String(o)); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  dropBtn.addEventListener('click', e => { e.stopPropagation(); setDrop(!drop.classList.contains('open')); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { setMenu(false); setDrop(false); } });
  document.addEventListener('click', e => { if (!e.target.closest('.dropdown')) setDrop(false); });
  document.addEventListener('keydown', e => {
    if (!$('lightbox').hidden) { if (e.key === 'Escape') closeLightbox(); else if (e.key === 'ArrowLeft') showLightbox(state.lb.i - 1); else if (e.key === 'ArrowRight') showLightbox(state.lb.i + 1); return; }
    if (e.key === 'Escape') { closeModal(); setMenu(false); setDrop(false); }
  });
  window.addEventListener('resize', () => { if (innerWidth > 1020) setMenu(false); });
  window.addEventListener('scroll', updateActiveLink, { passive: true }); on('toTop', 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function renderAll() { renderDepartments(); renderCourses(); renderFaculty(); renderStudents(); renderEvents(); renderNotices(); renderGallery(); }
function init() {
  applyTheme(loadThemePreference()); loadRegistrations();
  $('heroImg').src = art({ icon: '🏛️', colors: ['#143a7b', '#f5a623'], w: 640, h: 480 }); $('aboutImg').src = art({ icon: '🏫', colors: ['#1d4ed8', '#93c5fd'], w: 640, h: 480 });
  fillSelect($('courseDept'), DEPARTMENTS.map(d => [d.id, d.name]), 'All Departments'); $('courseDept').options[0].value = 'All';
  fillSelect($('courseDegree'), DEGREES.map(d => [d, d]), 'All Degrees'); $('courseDegree').options[0].value = 'All';
  fillSelect($('enqDept'), DEPARTMENTS.map(d => [d.id, d.name]), 'Select department');
  renderStats(); renderAdmission(); bindEvents(); updateActiveLink();
  ['deptGrid', 'courseGrid', 'facultyGrid', 'studentGrid', 'eventGrid'].forEach(id => { $(id).innerHTML = '<div class="skeleton"></div>'.repeat(4); }); // loading state
  setTimeout(renderAll, 450);
}
document.addEventListener('DOMContentLoaded', init);
