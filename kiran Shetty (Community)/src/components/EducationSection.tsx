import { motion } from "motion/react";
import { Award, Calendar, MapPin, BookOpen, Star, Download } from "lucide-react";

const educationTimeline = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Srinivas University Institute of Engineering and Technology, Mukka",
    location: "Karnataka, India",
    period: "2022 - 2026",
    grade: "7.8 CGPA",
    icon: "🎓",
    type: "Engineering",
  },
  {
    degree: "Pre-University Course (PUC)",
    institution: "PU College",
    location: "Karnataka, India",
    period: "2020 - 2022",
    grade: "62%",
    icon: "📚",
    type: "Pre-University",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "High School",
    location: "Karnataka, India",
    period: "2019 - 2020",
    grade: "69%",
    icon: "🏫",
    type: "Secondary",
  },
];

const certifications = [
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Google",
    date: "2024",
    badge: "🎯",
    description: "Comprehensive UX design methodology, user research, and prototyping",
    skills: ["User Research", "Wireframing", "Prototyping", "Usability Testing"],
    credentialId: "GUX-2024-KS",
  },
  {
    title: "Advanced UI/UX Design Certification",
    issuer: "Aspira Design",
    date: "2024",
    badge: "🎨",
    description: "Advanced design systems, interaction design, and visual design principles",
    skills: ["Design Systems", "Interaction Design", "Visual Design", "Brand Identity"],
    credentialId: "ASP-ADV-2024",
  },
  {
    title: "UI/UX Design Specialization",
    issuer: "Interaction Design Foundation",
    date: "2024",
    badge: "🚀",
    description: "Comprehensive UI/UX design specialization covering design principles and methodologies",
    skills: ["UI Design", "UX Design", "Design Thinking", "User Psychology"],
    credentialId: "IDF-SPEC-2024",
  },
  {
    title: "Project Management Fundamentals",
    issuer: "Coursera",
    date: "2024",
    badge: "📊",
    description: "Essential project management skills and methodologies for design teams",
    skills: ["Project Planning", "Team Coordination", "Agile", "Stakeholder Management"],
    credentialId: "CRS-PM-2024",
  },
  {
    title: "Full Stack Development",
    issuer: "Tech Institute",
    date: "June 2024",
    badge: "💻",
    description: "Complete full stack development training covering frontend and backend technologies",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    credentialId: "FST-2024-KS",
  },
];

const CertificationBadge = ({ cert, index }: { cert: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        z: 50 
      }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 p-6 shadow-2xl transition-all duration-300">
        {/* Animated border glow */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#7B45BD]/20 via-purple-500/20 to-[#7B45BD]/20 blur-sm"
        />
        
        <div className="relative z-10">
          {/* Badge header */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-4xl"
            >
              {cert.badge}
            </motion.div>
            
            <div className="text-right">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#7B45BD]/20 border border-[#7B45BD]/30">
                <Calendar className="w-3 h-3 mr-1" />
                <span className="text-[#7B45BD] text-xs font-medium">
                  {cert.date}
                </span>
              </div>
            </div>
          </div>

          {/* Certificate title */}
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#7B45BD] transition-colors">
            {cert.title}
          </h3>

          {/* Issuer */}
          <div className="flex items-center space-x-2 mb-3">
            <Award className="w-4 h-4 text-[#7B45BD]" />
            <span className="text-gray-300 font-medium">{cert.issuer}</span>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">
            {cert.description}
          </p>

          {/* Skills tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {cert.skills.map((skill: string, i: number) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="px-2 py-1 text-xs bg-white/10 border border-white/20 rounded-full text-gray-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* Credential ID */}
          <div className="text-xs text-gray-500 font-mono">
            ID: {cert.credentialId}
          </div>
        </div>

        {/* Floating particles for verified badge */}
        <div className="absolute top-2 right-2">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360] 
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
          >
            <Star className="w-3 h-3 text-white" />
          </motion.div>
        </div>

        {/* Hover effect particles */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100,
                y: Math.random() * 100,
                opacity: 0,
                scale: 0
              }}
              animate={{ 
                y: -20,
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{ 
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 2
              }}
              className="absolute w-1 h-1 bg-[#7B45BD] rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const EducationSection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7B45BD]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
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
            Education & <span className="text-[#7B45BD]">Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Continuous learning and professional development in design
          </p>
          
          {/* Download Resume Button */}
          <motion.a
            href="/resume-kiran-shetty.pdf"
            download="Kiran_Shetty_Resume.pdf"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#7B45BD] to-purple-600 text-white font-semibold shadow-lg hover:shadow-[#7B45BD]/50 transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </motion.a>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#7B45BD] mb-12 text-center"
          >
            Academic Journey
          </motion.h3>
          
          <div className="relative space-y-8">
            {/* Timeline line */}
            <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-[#7B45BD] via-purple-500 to-transparent" />
            
            {educationTimeline.map((edu, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.2, type: "spring", stiffness: 200 }}
                  viewport={{ once: true }}
                  className="absolute left-4 top-6 w-4 h-4 bg-[#7B45BD] rounded-full border-4 border-white/20 shadow-lg z-10"
                >
                  <div className="absolute inset-0 bg-[#7B45BD] rounded-full animate-ping opacity-75" />
                </motion.div>

                {/* Education card */}
                <div className="ml-16">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="relative overflow-hidden rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 p-8 shadow-2xl max-w-2xl"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="text-4xl">{edu.icon}</div>
                      
                      <div className="flex-1">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#7B45BD]/20 border border-[#7B45BD]/30 mb-3">
                          <span className="text-[#7B45BD] font-medium text-sm">
                            {edu.type}
                          </span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2">
                          {edu.degree}
                        </h3>
                        
                        <div className="flex flex-wrap gap-4 mb-4 text-gray-400 text-sm">
                          <div className="flex items-center space-x-2">
                            <BookOpen className="w-4 h-4" />
                            <span>{edu.institution}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{edu.period}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{edu.location}</span>
                          </div>
                        </div>

                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30">
                          <Star className="w-4 h-4 text-green-400 mr-2" />
                          <span className="text-green-400 font-semibold">
                            {edu.grade}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#7B45BD] mb-12 text-center"
          >
            Professional Certifications
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <CertificationBadge
                key={index}
                cert={cert}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Achievement summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { number: "5+", label: "Certifications Earned", icon: "🏆" },
              { number: "2+", label: "Years of Learning", icon: "📚" },
              { number: "100%", label: "Commitment to Growth", icon: "🚀" },
            ].map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 rounded-xl backdrop-blur-md bg-white/5 border border-white/10"
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <div className="text-3xl font-bold text-[#7B45BD] mb-2">
                  {achievement.number}
                </div>
                <div className="text-sm text-gray-400">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};