import type {
  FocusArea,
  LabEntry,
  NavItem,
  ProjectItem,
  SiteProfile,
} from '../types/portfolio'

/**
 * Editable portfolio content.
 * Replace every placeholder value below with your real details,
 * completed projects, lab notes, and verified links before publishing.
 */

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Labs & Write-ups', to: '/labs' },
  { label: 'Contact', to: '/contact' },
]

export const SITE_PROFILE: SiteProfile = {
  name: '[Your Name]',
  roleHeadline:
    'Software Development, Web Applications, Networking & Linux',
  locationPlaceholder: '[City, Country — Editable Placeholder]',
  availability: '[Availability Status — e.g., Open to entry-level roles or internships]',
  introSummary:
    '[Placeholder bio: Write 2–3 clear sentences about your background, what you enjoy building with code and web technologies, and your hands-on interest in computer networking and Linux systems.]',
  email: 'your.email@example.com',
  profileLinks: [
    {
      label: 'GitHub',
      handle: 'github.com/your-username',
      url: 'https://github.com/your-username',
      note: 'Placeholder link — replace with your GitHub profile URL',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/your-profile',
      url: 'https://www.linkedin.com/in/your-profile',
      note: 'Placeholder link — replace with your LinkedIn profile URL',
    },
  ],
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'software-web',
    title: 'Software & Web Applications',
    category: 'Software & Web',
    summary:
      'Building clean, accessible user interfaces and structured frontend applications with modern web standards.',
    topics: ['React', 'TypeScript', 'HTML & CSS', 'Tailwind CSS', 'SCSS', 'REST APIs'],
  },
  {
    id: 'networking',
    title: 'Computer Networking',
    category: 'Networking',
    summary:
      'Understanding how data travels across networks, troubleshooting connectivity, and documenting network topologies.',
    topics: ['TCP/IP', 'DNS & DHCP', 'Subnetting', 'Routing & Switching', 'Packet Analysis'],
  },
  {
    id: 'linux-systems',
    title: 'Linux & Systems',
    category: 'Linux & Systems',
    summary:
      'Working comfortably in the terminal, managing permissions and services, and automating routine tasks.',
    topics: ['Bash / Shell', 'Systemd & Logs', 'SSH', 'File Permissions', 'Git'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-placeholder-1',
    title: 'Sample Project: Web Application (Placeholder)',
    category: 'Software & Web',
    status: 'Placeholder',
    description:
      'Replace with a short description of a web app or software tool you built—what problem it solves and what your role was.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    links: [
      {
        label: 'Source Code (Placeholder)',
        url: 'https://github.com/your-username/project-one',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'project-placeholder-2',
    title: 'Sample Project: Network Topology & Lab (Placeholder)',
    category: 'Networking',
    status: 'Placeholder',
    description:
      'Replace with a networking project—for example, a segmented virtual network, VLAN setup, or DNS/DHCP lab configuration.',
    technologies: ['TCP/IP', 'VLANs', 'Routing', 'Packet Capture'],
    links: [],
    isPlaceholder: true,
  },
  {
    id: 'project-placeholder-3',
    title: 'Sample Project: Linux Automation Script (Placeholder)',
    category: 'Linux & Systems',
    status: 'Placeholder',
    description:
      'Replace with a Linux or CLI utility—such as a system health checker, log parser, or setup automation script.',
    technologies: ['Linux', 'Bash', 'SSH', 'Git'],
    links: [
      {
        label: 'Repository (Placeholder)',
        url: 'https://github.com/your-username/project-three',
      },
    ],
    isPlaceholder: true,
  },
]

export const LAB_ENTRIES: LabEntry[] = [
  {
    id: 'lab-placeholder-1',
    title: 'Lab Note: Tracing HTTP & DNS Requests (Placeholder)',
    topic: 'Networking',
    dateLabel: 'Placeholder Date',
    summary:
      'Document how you inspect DNS resolution, TCP handshakes, and HTTP headers in a controlled local lab environment.',
    keyTakeaways: [
      'Placeholder takeaway: What command or tool was used to observe traffic.',
      'Placeholder takeaway: One common issue you learned how to diagnose.',
    ],
    tools: ['dig', 'curl', 'Wireshark / tcpdump'],
    isPlaceholder: true,
  },
  {
    id: 'lab-placeholder-2',
    title: 'Lab Note: Linux Users, Permissions & SSH Hardening (Placeholder)',
    topic: 'Linux & Systems',
    dateLabel: 'Placeholder Date',
    summary:
      'Summarize practical steps taken in a virtual machine to manage least-privilege permissions and key-based SSH login.',
    keyTakeaways: [
      'Placeholder takeaway: How file ownership and chmod permissions protect configs.',
      'Placeholder takeaway: Verifying service status and journal logs.',
    ],
    tools: ['Ubuntu / Debian VM', 'OpenSSH', 'systemd', 'ufw'],
    isPlaceholder: true,
  },
  {
    id: 'lab-placeholder-3',
    title: 'Write-up: Structuring Type-Safe Frontend Routes (Placeholder)',
    topic: 'Software & Web',
    dateLabel: 'Placeholder Date',
    summary:
      'Short engineering note on organizing React Router layouts, accessible navigation links, and TypeScript interfaces.',
    keyTakeaways: [
      'Placeholder takeaway: Why shared layouts prevent duplicated header/footer code.',
      'Placeholder takeaway: Handling unknown URLs cleanly with a fallback route.',
    ],
    tools: ['React Router', 'TypeScript', 'Semantic HTML'],
    isPlaceholder: true,
  },
]
