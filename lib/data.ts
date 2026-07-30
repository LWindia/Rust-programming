export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Module {
  number: number;
  name: string;
  topics: string[];
  duration: string;
  difficulty: Difficulty;
  project: string;
  progress: number;
}

export const modules: Module[] = [
  {
    number: 1,
    name: 'Introduction to Rust',
    topics: ['Getting Started', 'Introduction to Rust Programming', 'Why Learn Rust?', 'Features & Advantages', 'Applications of Rust', 'Installation & Setup', 'The Rust Toolchain', 'Writing & Running Programs'],
    duration: '3 hours',
    difficulty: 'Beginner',
    project: '',
    progress: 0,
  },
  {
    number: 2,
    name: 'Rust Programming Fundamentals',
    topics: ['Variables & Mutability', 'Constants', 'Scalar & Compound Types', 'Type Inference & Casting', 'Comments', 'Operators', 'User Input & Output', 'Expressions & Statements', 'Functions & Return Values', 'Scope of Variables'],
    duration: '4 hours',
    difficulty: 'Beginner',
    project: '',
    progress: 0,
  },
  {
    number: 3,
    name: 'Decision Making & Control Flow',
    topics: ['Conditional Statements', 'if Statement', 'if-else Statement', 'Nested Conditions', 'else-if Ladder', 'match Expression', 'Pattern Matching Basics', 'loop', 'while Loop', 'for Loop', 'Loop Labels', 'break & continue'],
    duration: '4 hours',
    difficulty: 'Beginner',
    project: '',
    progress: 0,
  },
  {
    number: 4,
    name: 'Ownership & Memory Management',
    topics: ['Introduction to Ownership', 'Ownership Rules', 'Stack vs Heap', 'Move Semantics', 'Copy Trait', 'Clone Method', 'References', 'Borrowing', 'Mutable & Immutable References', 'Borrow Checker', 'Basic Lifetimes', 'Memory Safety in Rust'],
    duration: '6 hours',
    difficulty: 'Intermediate',
    project: '',
    progress: 0,
  },
  {
    number: 5,
    name: 'Collections & String Handling',
    topics: ['Arrays', 'Tuples', 'Slices', 'Strings', 'String Operations', 'Vectors', 'Vector Methods', 'HashMap', 'HashSet', 'Iterators', 'Working with Collections Efficiently'],
    duration: '5 hours',
    difficulty: 'Intermediate',
    project: '',
    progress: 0,
  },
  {
    number: 6,
    name: 'Structs, Enums & Pattern Matching',
    topics: ['Structs', 'Tuple Structs', 'Unit Structs', 'Struct Methods', 'Associated Functions', 'The self Keyword', 'Enums', 'Enum Variants', 'Option Enum', 'Result Enum', 'Advanced Pattern Matching', 'Creating Custom Data Types'],
    duration: '5 hours',
    difficulty: 'Intermediate',
    project: '',
    progress: 0,
  },
  {
    number: 7,
    name: 'Error Handling',
    topics: ['Error Handling in Rust', 'panic! Macro', 'Recoverable & Unrecoverable Errors', 'Result Type', 'Option Type', 'unwrap()', 'expect()', 'Error Propagation', 'Basic Custom Errors', 'Writing Reliable Applications'],
    duration: '4 hours',
    difficulty: 'Intermediate',
    project: '',
    progress: 0,
  },
  {
    number: 8,
    name: 'Modules, Packages & Cargo',
    topics: ['Project Structure', 'Modules', 'Packages', 'Crates', 'Visibility with pub', 'use Keyword', 'Organizing Code', 'Cargo Commands', 'Cargo.toml', 'Dependency Management', 'Building Release Applications'],
    duration: '4 hours',
    difficulty: 'Intermediate',
    project: '',
    progress: 0,
  },
  {
    number: 9,
    name: 'Traits & Generics',
    topics: ['Introduction to Traits', 'Implementing Traits', 'Default Trait Methods', 'Trait Bounds', 'Generic Functions', 'Generic Structs', 'Generic Enums', 'Code Reusability', 'Writing Flexible & Reusable Programs'],
    duration: '6 hours',
    difficulty: 'Advanced',
    project: '',
    progress: 0,
  },
  {
    number: 10,
    name: 'File Handling',
    topics: ['Reading Files', 'Writing Files', 'Appending Data', 'Working with File Paths', 'Reading User Input from Files', 'Command-Line Arguments', 'Processing Text Files', 'File Handling Best Practices'],
    duration: '4 hours',
    difficulty: 'Intermediate',
    project: '',
    progress: 0,
  },
  {
    number: 11,
    name: 'Advanced Rust Concepts',
    topics: ['Closures', 'Iterators', 'Iterator Adapters', 'Functional Programming Concepts', 'Smart Pointers (Introduction)', 'Box Smart Pointer', 'Rc Smart Pointer', 'Basic Thread Creation', 'Introduction to Concurrency', 'Performance Optimization Basics'],
    duration: '7 hours',
    difficulty: 'Advanced',
    project: '',
    progress: 0,
  },
  {
    number: 12,
    name: 'Rust Best Practices & Course Summary',
    topics: ['Rust Coding Standards', 'Writing Clean & Readable Code', 'Debugging Rust Programs', 'Common Compiler Errors & Fixes', 'Code Optimization Techniques', 'Rust Project Organization', 'Best Practices for Maintainable Code', 'Career Opportunities with Rust', 'Learning Resources & Next Steps', 'Course Summary & Q&A'],
    duration: '3 hours',
    difficulty: 'Advanced',
    project: '',
    progress: 0,
  },
];

export interface Project {
  name: string;
  difficulty: Difficulty;
  skills: string[];
  time: string;
  tech: string[];
  icon: string;
}

export const projects: Project[] = [
  { name: 'CLI Todo Manager', difficulty: 'Beginner', skills: ['Structs', 'File I/O', 'Serde'], time: '3 hrs', tech: ['clap', 'serde', 'ron'], icon: 'CheckSquare' },
  { name: 'Student Record Management System', difficulty: 'Intermediate', skills: ['HashMap', 'Traits', 'Error Handling'], time: '5 hrs', tech: ['std::collections', 'thiserror'], icon: 'GraduationCap' },
  { name: 'File Organizer Utility', difficulty: 'Intermediate', skills: ['File Handling', 'Path APIs', 'CLI'], time: '4 hrs', tech: ['std::fs', 'walkdir'], icon: 'FolderTree' },
  { name: 'Expense Tracker', difficulty: 'Intermediate', skills: ['Structs', 'CSV', 'Iterators'], time: '4 hrs', tech: ['csv', 'chrono'], icon: 'Wallet' },
  { name: 'Text File Analyzer', difficulty: 'Beginner', skills: ['Strings', 'Iterators', 'Closures'], time: '3 hrs', tech: ['regex', 'std::fs'], icon: 'FileSearch' },
  { name: 'Password Generator', difficulty: 'Beginner', skills: ['rand', 'CLI', 'Enums'], time: '2 hrs', tech: ['rand', 'clap'], icon: 'KeyRound' },
  { name: 'Notes Manager', difficulty: 'Intermediate', skills: ['File I/O', 'Timestamps', 'Search'], time: '4 hrs', tech: ['std::fs', 'serde'], icon: 'StickyNote' },
  { name: 'Multi-threaded File Processor', difficulty: 'Advanced', skills: ['Threads', 'Channels', 'Smart Pointers'], time: '6 hrs', tech: ['std::thread', 'crossbeam'], icon: 'Cpu' },
  { name: 'Mini Package Manager', difficulty: 'Advanced', skills: ['Modules', 'File Handling', 'Networking'], time: '7 hrs', tech: ['reqwest', 'tokio'], icon: 'Package' },
  { name: 'Rust System Monitoring Tool', difficulty: 'Advanced', skills: ['Concurrency', 'OS APIs', 'CLI'], time: '6 hrs', tech: ['sysinfo', 'clap'], icon: 'Activity' },
];

export const skills: string[] = [
  'Rust Syntax', 'Ownership', 'Borrowing', 'Memory Management', 'Traits', 'Generics',
  'Enums', 'Structs', 'Cargo', 'Error Handling', 'Collections', 'File Handling',
  'Command Line', 'Concurrency', 'Performance Optimization', 'Debugging', 'Clean Code',
];

export const companies: string[] = [
  'Cloudflare', 'Microsoft', 'Amazon AWS', 'Google', 'Meta', 'Discord',
  'Dropbox', 'Mozilla', 'Figma', '1Password',
];

export const stats: { value: string; label: string }[] = [
  { value: '12', label: 'Modules' },
  { value: '50+', label: 'Practical Examples' },
  { value: '100%', label: 'Hands-on' },
  { value: '10', label: 'Real Projects' },
];

export const floatingStats: { value: string; label: string }[] = [
  { value: '12', label: 'Modules' },
  { value: '12', label: 'Hours' },
  { value: '2', label: 'Days' },
  { value: '100%', label: 'Hands-on' },
  { value: '6', label: 'Hrs/Day' },
  { value: 'Beginner', label: 'Friendly' },
];

export const whyRust: { title: string; desc: string; icon: string }[] = [
  { title: 'Memory Safety without Garbage Collection', desc: 'Ownership and borrowing enforce safety at compile time — no GC, no runtime overhead.', icon: 'ShieldCheck' },
  { title: 'Blazing Fast Performance', desc: 'Zero-cost abstractions and C-level speed with the ergonomics of a modern language.', icon: 'Zap' },
  { title: 'Modern Systems Programming', desc: 'A contemporary take on systems work with a world-class type system and tooling.', icon: 'Cpu' },
  { title: 'Safe Concurrency', desc: 'Fearless concurrency — the compiler prevents data races before your code ever runs.', icon: 'GitBranch' },
  { title: 'Cross Platform Development', desc: 'Compile to Linux, macOS, Windows, embedded, WebAssembly, and beyond from one codebase.', icon: 'Globe' },
  { title: 'Low Memory Usage', desc: 'Predictable, minimal footprint ideal for embedded, edge, and resource-constrained environments.', icon: 'Gauge' },
  { title: 'Growing Industry Demand', desc: 'Rust has been the most loved language for years and adoption keeps accelerating.', icon: 'TrendingUp' },
  { title: 'Excellent Career Opportunities', desc: 'Systems, backend, blockchain, and infra roles pay a premium for Rust engineers.', icon: 'Briefcase' },
  { title: 'Trusted by Companies Worldwide', desc: 'From Cloudflare to Discord, the world\'s best engineering teams build on Rust.', icon: 'Building2' },
];

export const outcomes: string[] = [
  'Rust Fundamentals', 'Memory Management', 'Ownership Model', 'High Performance Programming',
  'Structs & Enums', 'Traits & Generics', 'Error Handling', 'Cargo Ecosystem',
  'CLI Development', 'Concurrency Basics', 'Professional Rust Coding Practices', 'Industry Ready Development',
];

export const audience: string[] = [
  'Students', 'Freshers', 'Python Developers', 'Java Developers', 'C/C++ Developers',
  'Backend Developers', 'Software Engineers', 'Competitive Programmers',
  'System Programmers', 'Anyone interested in modern systems programming',
];

export const features: string[] = [
  '100% Practical Sessions', 'Beginner Friendly', 'Industry Examples', 'Project Based Learning',
  'Live Coding', 'Downloadable Notes', 'Hands-on Exercises', 'Modern Rust Edition',
  'Career Guidance', 'Certificate Ready Skills',
];

export const faqs: { q: string; a: string }[] = [
  { q: 'Why should I learn Rust?', a: 'Rust delivers C-level performance with memory safety guaranteed at compile time. It is the most loved language year after year and is rapidly becoming the default for systems, backend, and performance-critical software.' },
  { q: 'Do I need C++ knowledge?', a: 'No. The course starts from absolute fundamentals and builds every concept from scratch. A basic understanding of any programming language helps, but C++ is not required.' },
  { q: 'Is Rust difficult?', a: 'Rust has a learning curve around ownership and borrowing, but the curriculum is structured to introduce each concept gradually with hands-on examples, making it approachable for beginners.' },
  { q: 'Is this beginner friendly?', a: 'Absolutely. Module 1 starts with installation and your first program, and every topic is reinforced with practical coding before moving to advanced concepts.' },
  { q: 'Will Cargo be covered?', a: 'Yes. Module 8 is dedicated to Cargo, crates, modules, packages, dependencies, visibility, and real project structure used by professional Rust engineers.' },
  { q: 'Will ownership be taught from scratch?', a: 'Yes. Module 4 covers ownership, borrowing, references, the borrow checker, moves, clones, copies, lifetimes, and stack vs heap — all with visual, hands-on examples.' },
  { q: 'Career opportunities after Rust?', a: 'Rust opens roles in systems programming, backend services, cloud infrastructure, blockchain, embedded, and DevOps tooling. The course includes dedicated career guidance in the final module.' },
];
