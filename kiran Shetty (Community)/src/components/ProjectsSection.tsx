import { motion } from "motion/react";
import { useState } from "react";
import { ExternalLink, ArrowRight, Clock, Users, TrendingUp, X, MessageCircle, Search, Lightbulb, Target } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

const projects = [
  {
    id: 1,
    title: "Beat the Bell Rush",
    subtitle: "Smart Canteen Tracker",
    category: "Campus Solution",
    description: "Real-time canteen tracking app that shows live crowd levels and estimated waiting time.",
    problem: "Students struggled with overcrowded canteens, long queues, and missed meals—especially during short breaks. My friend Rahul even skipped lunch before labs because of the crowd.",
    research: [
      "Conducted interviews with students",
      "Spoke to faculty (Prof. Meera)",
      "Observed crowd timings and patterns"
    ],
    solution: [
      "Live crowd levels tracking",
      "Estimated waiting time display",
      "Pre-order meal option"
    ],
    impact: [
      "Students saved time",
      "Reduced stress and chaos",
    ],
    testimonial: {
      quote: "If this existed earlier, I'd never have missed lunch before labs.",
      author: "Rahul"
    },
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW50ZWVuJTIwZm9vZCUyMHF1ZXVlfGVufDF8fHx8MTc1NjQ2NTM4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    metrics: [
      { icon: Clock, value: "50%", label: "Time Saved" },
      { icon: Users, value: "80%", label: "User Satisfaction" },
      { icon: TrendingUp, value: "Less", label: "Stress" },
    ],
    tags: ["Mobile App", "Real-time", "User Research", "Campus Tech"],
    timeline: "2 months",
  },
  {
    id: 2,
    title: "SafeWalk",
    subtitle: "Campus Safety & Virtual Walk Buddy",
    category: "Safety Solution",
    description: "A safety app that provides live location sharing and virtual walk companion features.",
    problem: "Students—especially girls—felt unsafe walking to PG or hostel alone. My friend Anjali expressed genuine fear about returning late at night.",
    research: [
      "Interviews with students",
      "Discussion with professors (Prof. Ramesh)",
      "Consultation with a local security startup"
    ],
    solution: [
      "Live location sharing",
      "Walk with a friend virtually feature",
      "SOS emergency alert button"
    ],
    impact: [
      "70% improved sense of safety",
      "Students felt emotionally supported",
    ],
    testimonial: {
      quote: "Now I feel like someone's walking with me, even when I'm alone.",
      author: "Anjali"
    },
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZldHklMjBhcHAlMjBtb2JpbGV8ZW58MXx8fHwxNzU2NDY1Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    metrics: [
      { icon: TrendingUp, value: "70%", label: "Safety Improvement" },
      { icon: Users, value: "High", label: "Trust Level" },
      { icon: Clock, value: "24/7", label: "Protection" },
    ],
    tags: ["Mobile App", "Safety", "Location", "SOS"],
    timeline: "2.5 months",
  },
  {
    id: 3,
    title: "AssignMate",
    subtitle: "Assignment & Attendance Tracker",
    category: "Academic Tool",
    description: "Smart academic planner with auto-reminders for assignments and attendance calculator.",
    problem: "Students often forgot deadlines, attendance percentages, and submissions. Vikram and Priya struggled with this constantly.",
    research: [
      "Reviewed the university ERP system",
      "Conducted 12+ student interviews",
      "Identified bottlenecks in academic tracking"
    ],
    solution: [
      "Auto-reminders for assignments",
      "Attendance calculator",
      "Weekly schedule sync"
    ],
    impact: [
      "50% fewer missed submissions",
      "Students felt more organized and in control",
      "Reduced anxiety around deadlines"
    ],
    testimonial: {
      quote: "This app keeps me on track and stress-free.",
      author: "Priya"
    },
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBsYXB0b3B8ZW58MXx8fHwxNzU2NDY1Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    metrics: [
      { icon: TrendingUp, value: "50%", label: "Better Submissions" },
      { icon: Clock, value: "On-time", label: "Deadlines" },
      { icon: Users, value: "Organized", label: "Students" },
    ],
    tags: ["Mobile App", "Education", "Reminders", "ERP"],
    timeline: "3 months",
  },
  {
    id: 4,
    title: "Colleevnto",
    subtitle: "Event Management App",
    category: "Campus Management",
    description: "Full event-management dashboard with budget tracker and task assignment system.",
    problem: "As Treasurer and later as President, event management became chaotic among student teams—budget confusion, poor communication, delayed updates.",
    research: [
      "Interviews with 20 event organizers",
      "Worked closely with faculty (Prof. Arjun & Prof. Shalini)",
      "Pain-points: task assignment, timelines, budgeting"
    ],
    solution: [
      "Budget tracker",
      "Task assignment system",
      "Event timeline view"
    ],
    impact: [
      "30% faster coordination",
      "Smoother fest operations",
    ],
    testimonial: {
      quote: "This app turned panic into precision.",
      author: "Event Organizer"
    },
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMG1hbmFnZW1lbnQlMjBkYXNoYm9hcmQ8ZW58MXx8fHwxNzU2NDY1Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    metrics: [
      { icon: TrendingUp, value: "30%", label: "Faster Coordination" },
      { icon: Users, value: "20+", label: "Teams" },
      { icon: Clock, value: "Smooth", label: "Operations" },
    ],
    tags: ["Dashboard", "Budget", "Tasks", "Events"],
    timeline: "4 months",
  },
  {
    id: 5,
    title: "CricAuction",
    subtitle: "Digital Cricket Auction Platform",
    category: "Sports Tech",
    description: "A digital auction system featuring real-time transparent bidding and automated team rosters.",
    problem: "College cricket auction was manual, unfair, slow, and lacked transparency.",
    research: [
      "Studied IPL auction patterns",
      "Worked with Rohit, Divya, and sports mentor Mr. Suresh",
      "Identified fairness issues and delays"
    ],
    solution: [
      "Real-time transparent bidding",
      "Automated team rosters",
      "Easy player comparison"
    ],
    impact: [
      "Fairer team selection",
      "More excitement and engagement",
    ],
    testimonial: {
      quote: "A mini-IPL experience.",
      author: "Students"
    },
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwYXVjdGlvbiUyMGJpZGRpbmd8ZW58MXx8fHwxNzU2NDY1Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    metrics: [
      { icon: TrendingUp, value: "Fair", label: "Selection" },
      { icon: Users, value: "High", label: "Engagement" },
      { icon: Clock, value: "Real-time", label: "Bidding" },
    ],
    tags: ["Web App", "Real-time", "Auction", "Sports"],
    timeline: "3 months",
  },
];

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="relative h-96 perspective-1000"
      >
        <motion.div
          className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          onHoverStart={() => setIsFlipped(true)}
          onHoverEnd={() => setIsFlipped(false)}
        >
          {/* Front of card */}
          <div className="absolute inset-0 w-full h-full backface-hidden rounded-[32px] overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 shadow-2xl">
            <div className="relative h-full">
              {/* Project image */}
              <div className="h-48 overflow-hidden relative">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="inline-block px-3 py-1 mb-3 rounded-full bg-[#7B45BD]/20 border border-[#7B45BD]/30">
                  <span className="text-[#7B45BD] text-xs font-medium">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-[#7B45BD] text-sm mb-3">
                  {project.subtitle}
                </p>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag: string, i: number) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs bg-white/10 rounded-full text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 text-xs bg-white/10 rounded-full text-gray-400">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div className="absolute inset-0 w-full h-full backface-hidden rounded-[32px] overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 shadow-2xl rotate-y-180">
            <div className="p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="text-[#7B45BD] text-sm">{project.subtitle}</p>
                </div>
              </div>

              <div className="mb-4 flex-1">
                <p className="text-gray-400 text-xs mb-2 flex items-center gap-2">
                  <Target className="w-3 h-3 text-[#7B45BD]" />
                  Problem
                </p>
                <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                  {project.problem}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {project.metrics.map((metric: any, i: number) => (
                  <div key={i} className="text-center p-3 rounded-2xl bg-white/5">
                    <metric.icon className="w-4 h-4 text-[#7B45BD] mx-auto mb-1" />
                    <div className="text-lg font-bold text-white">
                      {metric.value}
                    </div>
                    <div className="text-xs text-gray-400">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Timeline */}
              <div className="flex justify-between text-sm mb-4 p-3 rounded-2xl bg-white/5">
                <span className="text-gray-400">Timeline:</span>
                <span className="text-white">{project.timeline}</span>
              </div>

              <Button
                onClick={() => setShowModal(true)}
                className="w-full bg-gradient-to-r from-[#7B45BD] to-purple-600 hover:from-[#7B45BD]/80 hover:to-purple-500 text-white border-0 rounded-2xl"
                size="sm"
              >
                View Full Case Study
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Glow effect */}
        <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r from-[#7B45BD]/20 to-purple-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
      </motion.div>

      {/* Modal for full case study */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-[40px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Hero image */}
            <div className="relative h-64 overflow-hidden rounded-t-[40px]">
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="inline-block px-4 py-2 mb-4 rounded-full bg-[#7B45BD]/30 border border-[#7B45BD]/50 backdrop-blur-sm">
                  <span className="text-[#7B45BD] text-sm font-medium">
                    {project.category}
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-white mb-2">
                  {project.title}
                </h2>
                <p className="text-xl text-[#7B45BD]">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Metrics overview */}
              <div className="grid grid-cols-3 gap-6 mb-12">
                {project.metrics.map((metric: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-6 rounded-3xl bg-white/5 border border-white/10"
                  >
                    <metric.icon className="w-8 h-8 text-[#7B45BD] mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">
                      {metric.value}
                    </div>
                    <div className="text-sm text-gray-400">
                      {metric.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Problem section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/20">
                    <Target className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Problem</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed pl-[60px]">
                  {project.problem}
                </p>
              </motion.div>

              {/* Research section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                    <Search className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Research</h3>
                </div>
                <ul className="space-y-3 pl-[60px]">
                  {project.research.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-lg">
                      <span className="text-[#7B45BD] mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Solution section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-green-500/10 border border-green-500/20">
                    <Lightbulb className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Solution</h3>
                </div>
                <ul className="space-y-3 pl-[60px]">
                  {project.solution.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-lg">
                      <span className="text-[#7B45BD] mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Impact section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                    <TrendingUp className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Impact</h3>
                </div>
                <ul className="space-y-3 pl-[60px]">
                  {project.impact.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-lg">
                      <span className="text-[#7B45BD] mt-1">★</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Testimonial */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="p-6 rounded-3xl bg-gradient-to-br from-[#7B45BD]/10 to-purple-600/10 border border-[#7B45BD]/20"
              >
                <div className="flex items-start gap-4">
                  <MessageCircle className="w-8 h-8 text-[#7B45BD] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white text-lg italic mb-3">
                      "{project.testimonial.quote}"
                    </p>
                    <p className="text-gray-400">
                      — {project.testimonial.author}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Tags */}
              <div className="flex flex-wrap gap-3 mt-8">
                {project.tags.map((tag: string, i: number) => (
                  <span
                    key={i}
                    className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300 hover:bg-white/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export const ProjectsSection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7B45BD]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        
        {/* Floating geometric shapes */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 border border-white/5 rounded-lg"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              rotate: 0,
            }}
            animate={{
              y: [null, -30, 30],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Featured <span className="text-[#7B45BD]">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of impactful design solutions and user experiences
          </p>
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button
            className="group px-8 py-4 bg-gradient-to-r from-[#7B45BD] to-purple-600 hover:from-[#7B45BD]/80 hover:to-purple-500 text-white border-0 rounded-full"
            size="lg"
          >
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};