import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Users, Target, AlertTriangle, CheckCircle2, TrendingUp, Lightbulb, Award, Clock, Settings, FileCheck, Shield, Workflow, ChevronDown, ChevronUp } from 'lucide-react';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'forward' | 'backward'>('forward');

  const slides = [
    <TitleSlide key={0} />,
    <ObjectiveSlide key={1} />,
    <StakeholdersSlide key={2} />,
    <ScopeSlide key={3} />,
    <LifeCycleSlide key={4} />,
    <PMBOKProcessSlide key={5} />,
    <PMBOKKnowledgeSlide key={6} />,
    <WBSSlide key={7} />,
    <RiskManagementSlide key={8} />,
    <ScheduleSlide key={9} />,
    <TakeawaysSlide key={10} />,
    <ConclusionSlide key={11} />,
    <ThankYouSlide key={12} />
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setSlideDirection('forward');
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setSlideDirection('backward');
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-8">
      <div className="relative w-full max-w-[1920px] h-[1080px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="relative w-full h-full">
          {slides[currentSlide]}
        </div>

        {/* Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-full shadow-xl border border-slate-700/50">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-2.5 bg-slate-700 text-white rounded-full hover:bg-slate-600 disabled:opacity-20 disabled:cursor-not-allowed transition-all hover:scale-110 active:scale-95"
            title="Previous slide (←)"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-2 px-3">
            <span className="text-white font-semibold text-lg">
              {currentSlide + 1}
            </span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-400 text-sm">
              {slides.length}
            </span>
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="p-2.5 bg-cyan-500 text-white rounded-full hover:bg-cyan-400 disabled:opacity-20 disabled:cursor-not-allowed transition-all hover:scale-110 active:scale-95"
            title="Next slide (→)"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Slide indicator dots */}
        <div className="absolute bottom-8 right-8 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all ${
                idx === currentSlide
                  ? 'w-8 h-2 bg-cyan-500'
                  : 'w-2 h-2 bg-slate-400 hover:bg-slate-300'
              } rounded-full`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Slide 1: Title Slide
function TitleSlide() {
  return (
    <div className="h-full bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex flex-col items-center justify-center px-20 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-cyan-500/20 border border-cyan-500/30 rounded-full mb-4 backdrop-blur-sm">
          <Calendar className="text-cyan-400" size={24} />
          <span className="text-cyan-400 font-medium tracking-wide">Project Management</span>
        </div>
        <h1 className="text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-white">
          College Event Management System
        </h1>
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-1 w-24 bg-gradient-to-r from-transparent to-cyan-500 rounded-full"></div>
          <div className="h-1 w-12 bg-cyan-500 rounded-full"></div>
          <div className="h-1 w-24 bg-gradient-to-l from-transparent to-cyan-500 rounded-full"></div>
        </div>
        <p className="text-2xl text-slate-300 mt-8 font-light">
          A Comprehensive PMBOK-Based Project Study
        </p>
      </div>

      <div className="absolute bottom-16 left-16 right-16 flex justify-between items-end z-10">
        <div className="text-left space-y-3 bg-slate-900/50 backdrop-blur-sm px-8 py-4 rounded-xl border border-slate-700/50">
          <p className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Presented By</p>
          <p className="text-slate-200">Shardul Bali • Ayush Walke • Archit Archit Sonwalkar • Rishit Keshari</p>
        </div>
        <div className="text-right space-y-3 bg-slate-900/50 backdrop-blur-sm px-8 py-4 rounded-xl border border-slate-700/50">
          <p className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Institution</p>
          <p className="text-slate-200">Pune Vidyarthi Griha College of Engineering, <br></br>Technology and Management,Pune • 30 March 2026</p>
        </div>
      </div>
    </div>
  );
}

// Slide 2: Objective
function ObjectiveSlide() {
  const objectives = [
    { icon: Target, text: "Develop a centralized platform for managing college events end-to-end", category: "Core Goal" },
    { icon: Users, text: "Streamline event registration, approval, and attendance tracking", category: "User Experience" },
    { icon: Calendar, text: "Enable efficient scheduling and resource allocation for campus activities", category: "Operations" },
    { icon: TrendingUp, text: "Provide analytics and insights on event performance and participation", category: "Analytics" },
    { icon: CheckCircle2, text: "Ensure seamless communication between organizers and participants", category: "Communication" }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-blue-900 rounded-xl">
            <Target className="text-cyan-400" size={40} />
          </div>
          <h2 className="text-6xl font-bold text-slate-900">Project Objectives</h2>
        </div>
        <p className="text-xl text-slate-600 ml-24">Key goals driving the College Event Management System</p>
      </div>

      <div className="space-y-5 mt-16">
        {objectives.map((obj, idx) => (
          <div key={idx} className="flex items-start gap-6 p-6 bg-gradient-to-r from-slate-50 to-white rounded-xl border-l-4 border-blue-900 hover:shadow-lg hover:border-cyan-500 transition-all group">
            <div className="relative">
              <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                <obj.icon className="text-cyan-600" size={32} />
              </div>
              <div className="absolute -top-2 -left-2 w-6 h-6 bg-blue-900 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {idx + 1}
              </div>
            </div>
            <div className="flex-1 pt-1">
              <span className="inline-block text-xs font-semibold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full mb-2">
                {obj.category}
              </span>
              <p className="text-xl text-slate-700 leading-relaxed">{obj.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Slide 3: Key Stakeholders
function StakeholdersSlide() {
  const stakeholders = [
    { role: "Project Sponsor", name: "College Administration", responsibility: "Provide funding and strategic direction" },
    { role: "Project Manager", name: "Student Team Lead", responsibility: "Overall project coordination and delivery" },
    { role: "Development Team", name: "Engineering Students", responsibility: "System design, development, and testing" },
    { role: "End Users", name: "Students & Faculty", responsibility: "Event creation, registration, and participation" },
    { role: "Event Coordinators", name: "College Clubs & Societies", responsibility: "Organize and manage campus events" }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Users className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">Key Stakeholders</h2>
      </div>

      <div className="mt-16">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-5 text-left text-2xl font-semibold rounded-tl-xl">Role</th>
              <th className="p-5 text-left text-2xl font-semibold">Stakeholder</th>
              <th className="p-5 text-left text-2xl font-semibold rounded-tr-xl">Key Responsibility</th>
            </tr>
          </thead>
          <tbody>
            {stakeholders.map((sh, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                <td className="p-5 text-xl font-semibold text-blue-900">{sh.role}</td>
                <td className="p-5 text-xl text-slate-700">{sh.name}</td>
                <td className="p-5 text-xl text-slate-600">{sh.responsibility}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Slide 4: Project Scope
function ScopeSlide() {
  const inScope = [
    "Event creation and approval workflow",
    "Online registration and ticket management",
    "Venue and resource booking system",
    "Automated notifications and reminders",
    "Event analytics and reporting dashboard"
  ];

  const outScope = [
    "Financial accounting and invoicing",
    "Alumni relationship management",
    "Academic course management",
    "Library management integration",
    "Third-party vendor payments"
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-blue-900 rounded-xl">
            <FileCheck className="text-cyan-400" size={40} />
          </div>
          <h2 className="text-6xl font-bold text-slate-900">Project Scope</h2>
        </div>
        <p className="text-xl text-slate-600 ml-24">Clearly defined boundaries and deliverables</p>
      </div>

      <div className="grid grid-cols-2 gap-8 mt-14">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-6 p-4 bg-green-50 rounded-xl border-l-4 border-green-600">
            <CheckCircle2 className="text-green-600" size={32} />
            <h3 className="text-3xl font-bold text-slate-900">In Scope</h3>
            <div className="ml-auto bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full">
              {inScope.length} items
            </div>
          </div>
          <div className="space-y-3">
            {inScope.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-white rounded-lg border border-green-200 hover:border-green-400 hover:shadow-md transition-all group">
                <div className="flex items-center justify-center w-6 h-6 bg-green-600 text-white rounded-full flex-shrink-0 mt-0.5 text-xs font-bold">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-700 leading-tight">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-6 p-4 bg-red-50 rounded-xl border-l-4 border-red-600">
            <AlertTriangle className="text-red-600" size={32} />
            <h3 className="text-3xl font-bold text-slate-900">Out of Scope</h3>
            <div className="ml-auto bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-full">
              {outScope.length} items
            </div>
          </div>
          <div className="space-y-3">
            {outScope.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-gradient-to-r from-red-50 to-white rounded-lg border border-red-200 hover:border-red-400 hover:shadow-md transition-all group">
                <div className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full flex-shrink-0 mt-0.5 text-xs font-bold">
                  ✕
                </div>
                <p className="text-lg text-slate-700 leading-tight">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Slide 5: Project Life Cycle
function LifeCycleSlide() {
  const phases = [
    {
      name: "Initiation",
      icon: Lightbulb,
      deliverables: [
        "Project Charter",
        "Stakeholder Register",
        "Feasibility Study"
      ]
    },
    {
      name: "Planning",
      icon: Calendar,
      deliverables: [
        "Project Management Plan",
        "WBS & Schedule",
        "Risk Register"
      ]
    },
    {
      name: "Execution",
      icon: Settings,
      deliverables: [
        "System Architecture",
        "Database Design",
        "Module Development"
      ]
    },
    {
      name: "Monitoring",
      icon: TrendingUp,
      deliverables: [
        "Progress Reports",
        "Quality Metrics",
        "Change Requests"
      ]
    },
    {
      name: "Closure",
      icon: Award,
      deliverables: [
        "Final System Delivery",
        "User Documentation",
        "Lessons Learned"
      ]
    }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Workflow className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">Project Life Cycle</h2>
      </div>

      <div className="mt-12 space-y-6">
        {phases.map((phase, idx) => (
          <div key={idx} className="flex items-start gap-6">
            <div className="flex items-center gap-6 w-80">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                  <phase.icon className="text-cyan-400" size={32} />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {idx + 1}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{phase.name}</h3>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-3 gap-4">
              {phase.deliverables.map((deliverable, dIdx) => (
                <div key={dIdx} className="p-4 bg-slate-50 border border-slate-200 rounded-lg hover:border-cyan-500 hover:shadow-md transition-all">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-base text-slate-700 leading-tight">{deliverable}</p>
                  </div>
                </div>
              ))}
            </div>

            {idx < phases.length - 1 && (
              <div className="absolute left-[200px] w-0.5 h-6 bg-cyan-300" style={{ top: `${280 + (idx * 130)}px` }}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Slide 6: PMBOK Process Groups
function PMBOKProcessSlide() {
  const processes = [
    { group: "Initiating", implementation: "Stakeholder identification, project charter creation" },
    { group: "Planning", implementation: "WBS development, resource planning, risk assessment" },
    { group: "Executing", implementation: "Team coordination, system development, quality assurance" },
    { group: "Monitoring & Controlling", implementation: "Progress tracking, scope verification, change control" },
    { group: "Closing", implementation: "Final deliverable acceptance, lessons learned documentation" }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Workflow className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">PMBOK Process Groups</h2>
      </div>

      <div className="mt-16">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-5 text-left text-2xl font-semibold rounded-tl-xl w-1/3">Process Group</th>
              <th className="p-5 text-left text-2xl font-semibold rounded-tr-xl">Practical Implementation</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((proc, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                <td className="p-5 text-xl font-semibold text-blue-900">{proc.group}</td>
                <td className="p-5 text-xl text-slate-700">{proc.implementation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Slide 7: PMBOK Knowledge Areas
function PMBOKKnowledgeSlide() {
  const knowledgeAreas = [
    { area: "Scope Management", action: "Define features: registration, notifications, analytics" },
    { area: "Time Management", action: "3-month development sprint with weekly milestones" },
    { area: "Cost Management", action: "Budget allocation: hosting, tools, testing" },
    { area: "Quality Management", action: "Code reviews, unit testing, user acceptance testing" },
    { area: "Resource Management", action: "Team roles: frontend, backend, UI/UX, QA" },
    { area: "Communication Management", action: "Weekly stand-ups, progress reports, stakeholder updates" },
    { area: "Risk Management", action: "Identify technical risks, create mitigation plans" },
    { area: "Stakeholder Management", action: "Regular feedback sessions with users and sponsors" }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-blue-900 rounded-xl">
          <FileCheck className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">PMBOK Knowledge Areas</h2>
      </div>

      <div className="mt-12">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-4 text-left text-2xl font-semibold rounded-tl-xl w-1/3">Knowledge Area</th>
              <th className="p-4 text-left text-2xl font-semibold rounded-tr-xl">Real-World Action</th>
            </tr>
          </thead>
          <tbody>
            {knowledgeAreas.map((ka, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                <td className="p-4 text-lg font-semibold text-blue-900">{ka.area}</td>
                <td className="p-4 text-lg text-slate-700">{ka.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Slide 8: Work Breakdown Structure
function WBSSlide() {
  const [expandedNodes, setExpandedNodes] = useState<string[]>(['root']);

  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev =>
      prev.includes(nodeId) ? prev.filter(id => id !== nodeId) : [...prev, nodeId]
    );
  };

  const wbsData = {
    id: 'root',
    title: 'College Event Management System',
    children: [
      {
        id: 'requirements',
        title: '1. Requirements Analysis',
        color: 'bg-blue-600',
        children: [
          { id: 'req-1', title: '1.1 Stakeholder Interviews', color: 'bg-blue-400' },
          { id: 'req-2', title: '1.2 Requirement Documentation', color: 'bg-blue-400' },
          { id: 'req-3', title: '1.3 Functional Specifications', color: 'bg-blue-400' },
          { id: 'req-4', title: '1.4 Non-functional Requirements', color: 'bg-blue-400' }
        ]
      },
      {
        id: 'design',
        title: '2. System Design',
        color: 'bg-purple-600',
        children: [
          { id: 'des-1', title: '2.1 Database Schema', color: 'bg-purple-400' },
          { id: 'des-2', title: '2.2 System Architecture', color: 'bg-purple-400' },
          { id: 'des-3', title: '2.3 UI/UX Wireframes', color: 'bg-purple-400' },
          { id: 'des-4', title: '2.4 API Design', color: 'bg-purple-400' }
        ]
      },
      {
        id: 'development',
        title: '3. Development',
        color: 'bg-cyan-600',
        children: [
          { id: 'dev-1', title: '3.1 User Management', color: 'bg-cyan-400' },
          { id: 'dev-2', title: '3.2 Event Creation', color: 'bg-cyan-400' },
          { id: 'dev-3', title: '3.3 Registration System', color: 'bg-cyan-400' },
          { id: 'dev-4', title: '3.4 Venue Booking', color: 'bg-cyan-400' },
          { id: 'dev-5', title: '3.5 Notifications', color: 'bg-cyan-400' },
          { id: 'dev-6', title: '3.6 Analytics Dashboard', color: 'bg-cyan-400' }
        ]
      },
      {
        id: 'testing',
        title: '4. Testing & Deployment',
        color: 'bg-green-600',
        children: [
          { id: 'test-1', title: '4.1 Unit Testing', color: 'bg-green-400' },
          { id: 'test-2', title: '4.2 Integration Testing', color: 'bg-green-400' },
          { id: 'test-3', title: '4.3 UAT', color: 'bg-green-400' },
          { id: 'test-4', title: '4.4 Performance Testing', color: 'bg-green-400' },
          { id: 'test-5', title: '4.5 Deployment', color: 'bg-green-400' }
        ]
      }
    ]
  };

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Workflow className="text-cyan-400" size={40} />
        </div>
        <div>
          <h2 className="text-6xl font-bold text-slate-900">Work Breakdown Structure</h2>
          <p className="text-lg text-slate-600 mt-2">Click on nodes to expand/collapse</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center">
        {/* Level 0 - Root */}
        <div className="relative">
          <button
            onClick={() => toggleNode('root')}
            className="px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-3"
          >
            <span className="text-2xl font-bold">{wbsData.title}</span>
            {expandedNodes.includes('root') ? (
              <ChevronUp size={24} />
            ) : (
              <ChevronDown size={24} />
            )}
          </button>

          {/* Connector line down */}
          {expandedNodes.includes('root') && (
            <div className="absolute left-1/2 -translate-x-1/2 w-1 h-8 bg-slate-300"></div>
          )}
        </div>

        {/* Level 1 - Main Categories */}
        {expandedNodes.includes('root') && (
          <div className="mt-8 relative">
            {/* Horizontal connector line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-300" style={{ top: '-16px' }}></div>

            <div className="flex gap-6">
              {wbsData.children.map((category, idx) => (
                <div key={category.id} className="relative flex flex-col items-center">
                  {/* Vertical connector to horizontal line */}
                  <div className="absolute w-1 h-4 bg-slate-300" style={{ top: '-16px', left: '50%', transform: 'translateX(-50%)' }}></div>

                  <button
                    onClick={() => toggleNode(category.id)}
                    className={`px-6 py-3 ${category.color} text-white rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2 w-64`}
                  >
                    <span className="text-lg font-semibold flex-1 text-left">{category.title}</span>
                    {expandedNodes.includes(category.id) ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </button>

                  {/* Vertical connector down to children */}
                  {expandedNodes.includes(category.id) && category.children && (
                    <div className="w-1 h-6 bg-slate-300 mt-0"></div>
                  )}

                  {/* Level 2 - Sub-tasks */}
                  {expandedNodes.includes(category.id) && category.children && (
                    <div className="mt-0 flex flex-col gap-3">
                      {category.children.map((child) => (
                        <div
                          key={child.id}
                          className={`px-4 py-2 ${child.color} text-white rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105 text-center text-sm font-medium w-64`}
                        >
                          {child.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="absolute bottom-24 right-20 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded"></div>
          <span className="text-slate-600">Requirements</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-600 rounded"></div>
          <span className="text-slate-600">Design</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-cyan-600 rounded"></div>
          <span className="text-slate-600">Development</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-600 rounded"></div>
          <span className="text-slate-600">Testing</span>
        </div>
      </div>
    </div>
  );
}

// Slide 9: Risk Management
function RiskManagementSlide() {
  const risks = [
    { risk: "Technical complexity in integration", probability: "High", impact: "High", mitigation: "Conduct POC, hire experienced developers" },
    { risk: "Low user adoption", probability: "Medium", impact: "High", mitigation: "User training, phased rollout, feedback loops" },
    { risk: "Data security vulnerabilities", probability: "Medium", impact: "Critical", mitigation: "Security audits, encryption, access controls" },
    { risk: "Scope creep", probability: "High", impact: "Medium", mitigation: "Strict change control, regular scope reviews" },
    { risk: "Resource unavailability", probability: "Low", impact: "Medium", mitigation: "Cross-training, backup team members" }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Shield className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">Risk Management</h2>
      </div>

      <div className="mt-12">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-4 text-left text-xl font-semibold rounded-tl-xl">Risk</th>
              <th className="p-4 text-center text-xl font-semibold">Probability</th>
              <th className="p-4 text-center text-xl font-semibold">Impact</th>
              <th className="p-4 text-left text-xl font-semibold rounded-tr-xl">Mitigation Strategy</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((r, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                <td className="p-4 text-lg text-slate-800">{r.risk}</td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    r.probability === 'High' ? 'bg-red-100 text-red-700' :
                    r.probability === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {r.probability}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    r.impact === 'Critical' ? 'bg-purple-100 text-purple-700' :
                    r.impact === 'High' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {r.impact}
                  </span>
                </td>
                <td className="p-4 text-lg text-slate-700">{r.mitigation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Slide 10: Project Schedule
function ScheduleSlide() {
  const tasks = [
    { task: "Requirements & Planning", duration: 15, start: 0, color: "bg-blue-600", team: "BA Team" },
    { task: "UI/UX Design", duration: 10, start: 12, color: "bg-purple-600", team: "Design" },
    { task: "Backend Development", duration: 25, start: 15, color: "bg-cyan-600", team: "Backend" },
    { task: "Frontend Development", duration: 25, start: 20, color: "bg-green-600", team: "Frontend" },
    { task: "Integration & Testing", duration: 15, start: 40, color: "bg-orange-600", team: "QA Team" },
    { task: "User Training & Deployment", duration: 10, start: 50, color: "bg-red-600", team: "DevOps" }
  ];

  const weeks = Array.from({ length: 13 }, (_, i) => i);

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Clock className="text-cyan-400" size={40} />
        </div>
        <div className="flex-1">
          <h2 className="text-6xl font-bold text-slate-900">Project Schedule</h2>
          <p className="text-xl text-slate-600 mt-2">12-Week Development Timeline</p>
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-6 flex items-center">
          <div className="w-72"></div>
          <div className="flex-1 flex">
            {weeks.map((week) => (
              <div key={week} className="flex-1 text-center">
                <div className="text-xs text-slate-500 font-medium">W{week}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {tasks.map((t, idx) => (
            <div key={idx} className="flex items-center group">
              <div className="w-72 pr-6">
                <p className="text-lg font-semibold text-slate-800">{t.task}</p>
                <p className="text-sm text-slate-500">{t.team} • {t.duration} days</p>
              </div>
              <div className="flex-1 bg-slate-100 rounded-lg h-14 relative border border-slate-200">
                <div
                  className={`${t.color} h-full rounded-lg shadow-md flex items-center px-4 text-white font-medium transition-all group-hover:shadow-lg relative`}
                  style={{
                    width: `${(t.duration / 60) * 100}%`,
                    marginLeft: `${(t.start / 60) * 100}%`
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-6 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded"></div>
            <span className="text-sm text-slate-600">Planning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-600 rounded"></div>
            <span className="text-sm text-slate-600">Design</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cyan-600 rounded"></div>
            <span className="text-sm text-slate-600">Backend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <span className="text-sm text-slate-600">Frontend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-600 rounded"></div>
            <span className="text-sm text-slate-600">Testing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span className="text-sm text-slate-600">Deployment</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Slide 11: Key Takeaways
function TakeawaysSlide() {
  const takeaways = [
    { icon: Target, text: "Clear scope definition prevents feature creep" },
    { icon: Users, text: "Regular stakeholder engagement ensures alignment" },
    { icon: Shield, text: "Proactive risk management saves time and resources" },
    { icon: TrendingUp, text: "Agile methodology enables flexibility and rapid delivery" },
    { icon: CheckCircle2, text: "Quality assurance must be integrated throughout" }
  ];

  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Lightbulb className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">Key Takeaways</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 mt-16">
        {takeaways.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 p-6 bg-gradient-to-r from-slate-50 to-white rounded-xl border-l-4 border-cyan-500 shadow-md hover:shadow-xl transition-shadow">
            <div className="p-5 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl">
              <item.icon className="text-cyan-400" size={40} />
            </div>
            <p className="text-2xl text-slate-700 font-medium">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Slide 12: Conclusion
function ConclusionSlide() {
  return (
    <div className="h-full bg-white p-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-blue-900 rounded-xl">
          <Award className="text-cyan-400" size={40} />
        </div>
        <h2 className="text-6xl font-bold text-slate-900">Conclusion</h2>
      </div>

      <div className="space-y-8 mt-14">
        <div className="relative p-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-l-4 border-blue-900">
          <p className="text-2xl text-slate-800 leading-relaxed">
            This project successfully demonstrates how <span className="font-bold text-blue-900">PMBOK methodology</span> can be applied to deliver a comprehensive event management solution for educational institutions.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="relative p-6 bg-white rounded-xl shadow-md border-t-4 border-blue-900 hover:shadow-xl transition-shadow group">
            <div className="absolute top-4 right-4 w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center text-white text-sm font-bold">
              1
            </div>
            <CheckCircle2 className="text-green-600 mb-4" size={44} />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Structured Methodology</h3>
            <p className="text-base text-slate-600 leading-relaxed">Systematic planning and execution ensures predictable outcomes</p>
          </div>

          <div className="relative p-6 bg-white rounded-xl shadow-md border-t-4 border-cyan-600 hover:shadow-xl transition-shadow group">
            <div className="absolute top-4 right-4 w-8 h-8 bg-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              2
            </div>
            <Users className="text-blue-600 mb-4" size={44} />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Stakeholder Engagement</h3>
            <p className="text-base text-slate-600 leading-relaxed">Continuous collaboration maintains project alignment</p>
          </div>

          <div className="relative p-6 bg-white rounded-xl shadow-md border-t-4 border-purple-600 hover:shadow-xl transition-shadow group">
            <div className="absolute top-4 right-4 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              3
            </div>
            <TrendingUp className="text-purple-600 mb-4" size={44} />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Iterative Enhancement</h3>
            <p className="text-base text-slate-600 leading-relaxed">Agile practices allow rapid adaptation to change</p>
          </div>
        </div>

        <div className="relative overflow-hidden p-8 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 rounded-xl shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full -ml-32 -mb-32"></div>
          <div className="relative z-10">
            <p className="text-2xl text-white text-center font-medium leading-relaxed">
              Successfully combining academic knowledge with practical implementation creates sustainable, scalable solutions for real-world challenges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Slide 13: Thank You
function ThankYouSlide() {
  return (
    <div className="h-full bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex flex-col items-center justify-center px-20 text-white">
      <div className="text-center space-y-12">
        <div className="inline-flex p-6 bg-cyan-500/20 border-2 border-cyan-500/40 rounded-full mb-6">
          <Award className="text-cyan-400" size={80} />
        </div>

        <h1 className="text-8xl font-bold tracking-tight">
          Thank You
        </h1>

        <div className="h-1 w-48 bg-cyan-500 mx-auto rounded-full"></div>

        <p className="text-3xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Questions & Discussion
        </p>

        <div className="pt-12 flex gap-8 justify-center items-center">
          <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-lg">
            <Calendar className="text-cyan-400" size={28} />
            <span className="text-xl text-slate-300">College Event Management System</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-white/10 rounded-lg">
            <Users className="text-cyan-400" size={28} />
            <span className="text-xl text-slate-300">Project Management</span>
          </div>
        </div>
      </div>
    </div>
  );
}