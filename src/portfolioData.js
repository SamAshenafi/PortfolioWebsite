export const profile = {
  name: 'Sam Ashenafi',
  location: 'Alexandria, VA · Washington, DC metro',
  email: 's4shenafi@gmail.com',
  github: 'https://github.com/SamAshenafi',
  focus: 'IT support · Systems administration · Software development',
  summary: 'Computer science graduate with hands-on experience troubleshooting Windows and software issues, supporting end users, and building accessible web applications. I combine a developer’s problem-solving mindset with patient, clear technical support.',
  education: { school: 'Louisiana State University', degree: 'B.S. Computer Science', period: 'September 2021 – May 2025', location: 'Baton Rouge, LA' },
};

export const experience = [
  {
    org: 'Family Day Home', role: 'Technical Support & Parent Communication', period: 'Sep 2025 – Oct 2026', location: 'Alexandria, VA',
    summary: 'Kept everyday technology running for a family childcare operation while communicating clearly with staff and parents.',
    points: [
      'Troubleshot Windows computers, printers, and Microsoft Office issues.',
      'Assisted with computer setup and provided practical support to staff.',
      'Responded to parent questions and explained procedures clearly.',
    ],
    tags: ['Windows', 'Microsoft Office', 'Printers', 'End-user support'],
  },
  {
    org: 'ProudMe', role: 'Frontend Developer', period: 'May 2024 – May 2025', location: 'Baton Rouge, LA',
    summary: 'Worked on a Louisiana state-funded educational wellness platform for middle school students, combining frontend development with user support.',
    points: [
      'Supported teachers and students through hands-on application training and troubleshooting.',
      'Triaged, tested, and resolved frontend functionality and usability issues.',
      'Built responsive React and Material UI components, interactive progress tracking, and data visualizations.',
      'Integrated and tested OpenAI API feedback with teammates and refined age-appropriate responses.',
    ],
    tags: ['React', 'Material UI', 'Testing', 'OpenAI API', 'Agile'],
  },
];

export const projects = [
  {
    id: 'directory', name: 'Active Directory home lab', type: 'IT & infrastructure', category: 'it', visual: 'directory', title: 'Identity, access & Windows administration',
    summary: 'A simulated enterprise Windows environment built to practice centralized identity management, network services, and user support.',
    contributions: ['Configured a Windows Server domain controller with organizational units and user/group accounts.', 'Applied Group Policy password and account lockout policies.', 'Configured DNS/DHCP and documented setup and troubleshooting.'],
    tags: ['Windows Server', 'AD DS', 'Group Policy', 'DNS/DHCP'],
    evidence: 'Previous personal lab · documented on résumé; new GitHub walkthrough planned.',
  },
  {
    id: 'daycare', name: 'Daycare management system', type: 'Software & data', category: 'software', visual: 'data', title: 'Relational data in a real application',
    summary: 'A Java and SQLite application for managing attendance, parent records, classes, and other daycare operations with generated test data.',
    contributions: ['Designed the relational schema and built command-line create, read, update, and delete workflows.', 'Implemented database initialization and generated test records.', 'Tested queries with DB Browser and provided scripts for Windows, macOS, and Linux.'],
    tags: ['Java', 'SQLite', 'JDBC', 'SQL'], url: 'https://github.com/SamAshenafi/DayCareDatabaseProject', linkLabel: 'View repository',
    evidence: 'Source code & setup instructions on GitHub.',
  },
  {
    id: 'proudme', name: 'ProudMe', type: 'Professional experience', category: 'software', visual: 'app', title: 'Accessible frontend & support',
    summary: 'Educational platform work that combined responsive interface development, application troubleshooting, and user training.',
    contributions: ['Updated the Journal page with interactive inputs, progress indicators, and charts.', 'Worked with UX and engineering teammates to translate Figma designs into React and Material UI.', 'Integrated and tested AI feedback and supported teachers and students.'],
    tags: ['React', 'Material UI', 'REST APIs', 'OpenAI API'], evidence: 'Team experience · no student data or internal screens included.',
  },
  {
    id: 'building', name: 'Building Dreams', type: 'Software & data', category: 'software', visual: 'pc', title: 'Interactive PC build selection',
    summary: 'A team web project for choosing computer components and calculating the total cost of a custom build.',
    contributions: ['Led frontend development of the interactive build page.', 'Worked with teammates on parts data, API integration, and compatibility validation.', 'Tested dynamic functionality and responsive layouts.'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], evidence: 'Team project · source not linked because the current GitHub repository is empty.',
  },
  {
    id: 'fox', name: 'Project: Fox', type: 'Creative development', category: 'creative', visual: 'fox', title: 'Team-built adventure RPG',
    summary: 'A short C++ adventure game built with raylib in a team project.',
    contributions: ['Contributed main menu UI and in-game screens and textures.', 'Designed and implemented victory and game-over screens.'],
    tags: ['C++', 'raylib', 'UI design'], url: 'https://github.com/SamAshenafi/Project-FOX', linkLabel: 'View repository',
    image: 'media/project-fox.jpg', video: 'ProjectFox.mp4', evidence: 'Source code and original demonstration.',
  },
  {
    id: 'hop', name: 'Hop', type: 'Creative development', category: 'creative', visual: 'hop', title: '2D platformer in Unity',
    summary: 'A two-level Unity platformer featuring precision jumping and hidden obstacles.',
    contributions: ['Built player movement, jumping, and collision detection using custom C# scripts.', 'Designed obstacle-focused levels and visual feedback.'],
    tags: ['Unity', 'C#', 'Game design'], url: 'https://sashen1.itch.io/watchout', linkLabel: 'View game', evidence: 'Playable project on itch.io.',
  },
  {
    id: 'alarm', name: 'Alarm clock', type: 'Creative development', category: 'creative', visual: 'clock', title: 'Java desktop interface',
    summary: 'A desktop alarm clock with a Java Swing interface, time entry, sound, and an alarm popup.',
    contributions: ['Implemented the interface and time-based alarm behavior.', 'Added alarm audio and user feedback.'],
    tags: ['Java', 'Swing'], url: 'https://github.com/SamAshenafi/AlarmClock', linkLabel: 'View repository',
    image: 'media/alarm-clock.jpg', video: 'AlarmClock.mp4', evidence: 'Source code and original demonstration.',
  },
];

export const skills = [
  { label: 'IT support', items: ['Windows 10/11', 'Microsoft Office', 'Hardware & peripherals', 'Software troubleshooting', 'Issue triage', 'End-user training', 'Documentation'] },
  { label: 'Systems & networking', items: ['Windows Server', 'Active Directory', 'Group Policy', 'DNS / DHCP', 'Linux fundamentals'] },
  { label: 'Development', items: ['Java', 'JavaScript', 'SQL', 'HTML / CSS', 'React', 'Material UI', 'C++', 'Bootstrap'] },
  { label: 'Tools & data', items: ['Git / GitHub', 'SQLite', 'MongoDB', 'JUnit', 'VS Code', 'Figma', 'OpenAI API'] },
];

export const designs = [
  { id: 'signal', name: 'Signal', short: 'Recommended', description: 'Focused, modern systems-and-support portfolio with a warm dark palette.' },
  { id: 'editorial', name: 'Editorial', short: 'Professional', description: 'Bright, typography-led narrative with strong work history and case-study rows.' },
  { id: 'console', name: 'Operations', short: 'Technical', description: 'Compact workstation-inspired navigation, evidence cards, and clear skill groups.' },
  { id: 'casebook', name: 'Casebook', short: 'Project-first', description: 'A gallery-led portfolio with prominent project stories and a visual career timeline.' },
];
