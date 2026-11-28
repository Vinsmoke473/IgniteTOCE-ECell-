import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, Sparkles, Linkedin, Twitter, Mail, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';

const Team: React.FC = () => {
  const ref = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  


  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  const teamMembers = [
    {
      name: 'Aditya Sharma',
      role: 'President',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Passionate about fostering entrepreneurship and innovation among students.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'aditya@ecell.in'
      }
    },
    {
      name: 'Priya Patel',
      role: 'Vice President',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Dedicated to creating opportunities for aspiring entrepreneurs to grow and succeed.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'priya@ecell.in'
      }
    },
    {
      name: 'Rahul Gupta',
      role: 'Technical Lead',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Tech enthusiast with a vision to leverage technology for solving real-world problems.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'rahul@ecell.in'
      }
    },
    {
      name: 'Ananya Singh',
      role: 'Marketing Head',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Creative mind with expertise in digital marketing and brand building strategies.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'ananya@ecell.in'
      }
    },
    {
      name: 'Vikram Mehta',
      role: 'Events Coordinator',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Experienced in organizing impactful events that bring together entrepreneurs and mentors.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'vikram@ecell.in'
      }
    },
    {
      name: 'Neha Kapoor',
      role: 'Finance Manager',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Detail-oriented professional managing financial aspects of E-Cell initiatives.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'neha@ecell.in'
      }
    },
    {
      name: 'Arjun Reddy',
      role: 'Outreach Coordinator',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Building partnerships with industry leaders and alumni to strengthen the E-Cell network.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'arjun@ecell.in'
      }
    },
    {
      name: 'Meera Joshi',
      role: 'Content Strategist',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      bio: 'Crafting compelling narratives to inspire and educate the entrepreneurial community.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'meera@ecell.in'
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 100
      },
    },
  };

  return (
    <section id="team" className="py-20 bg-gray-900 relative" ref={sectionRef}>
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute w-full h-full">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-40 h-40 border border-orange-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
                rotate: [0, 90, 180, 270, 360],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      </div>
      
      <motion.div 
        className="container mx-auto px-4 md:px-6 relative z-10"
        style={{ opacity, scale }}
      >
        <motion.div
          ref={ref}
          initial="hidden"
          animate={ "visible" }
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800 bg-opacity-70 backdrop-blur text-sm text-gray-300 mb-6"
          >
            <Users size={16} className="text-orange-500 mr-2" />
            <span>Meet Our Team</span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            The <span className="text-shimmer">Visionaries</span> Behind E-Cell
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="max-w-3xl mx-auto text-gray-300"
          >
            Our team consists of passionate individuals dedicated to fostering entrepreneurship and innovation among students.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={ "visible"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="team-card bg-gray-800 rounded-lg overflow-hidden"
            >
              <div className="relative group">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 w-full p-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                      <p className="text-orange-500">{member.role}</p>
                    </div>
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.a 
                        href={member.social.linkedin} 
                        className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-orange-600 hover:text-white transition-colors duration-300"
                        whileHover={{ y: -3, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Linkedin size={16} />
                      </motion.a>
                      <motion.a 
                        href={member.social.twitter} 
                        className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-orange-600 hover:text-white transition-colors duration-300"
                        whileHover={{ y: -3, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Twitter size={16} />
                      </motion.a>
                      <motion.a 
                        href={`mailto:${member.social.email}`} 
                        className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-orange-600 hover:text-white transition-colors duration-300"
                        whileHover={{ y: -3, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Mail size={16} />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center glass-effect p-8 rounded-xl"
        >
          <h3 className="text-2xl font-semibold mb-4 flex items-center justify-center">
            <Sparkles size={24} className="text-orange-500 mr-2" />
            Join Our Team
          </h3>
          <p className="max-w-3xl mx-auto text-gray-300 mb-6">
            We're always looking for passionate individuals to join our team. If you're interested in entrepreneurship and want to make a difference, we'd love to hear from you!
          </p>
          <motion.a 
            href="#contact" 
            className="btn-hover-effect inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Apply Now
            <ExternalLink size={18} className="ml-2" />
          </motion.a>
        </motion.div>
        
        {/* Testimonials */}
        <div className="mt-20">
          <h3 className="text-2xl font-semibold mb-8 text-center">What Our Alumni Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Being part of E-Cell was a transformative experience that shaped my entrepreneurial journey.",
                author: "Ravi Kumar",
                position: "Founder, TechStart",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              },
              {
                quote: "The mentorship and networking opportunities provided by E-Cell were invaluable for my startup.",
                author: "Sneha Reddy",
                position: "CEO, GreenInnovate",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              },
              {
                quote: "E-Cell equipped me with the skills and confidence to take on entrepreneurial challenges.",
                author: "Karan Malhotra",
                position: "Co-founder, FinEdge",
                image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 } }
                transition={{ duration: 0.5, delay: 0.2 * index }}
                className="bg-gray-800 p-6 rounded-lg relative"
              >
                <div className="absolute -top-5 left-6">
                  <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>
                </div>
                <div className="pt-6">
                  <p className="text-gray-300 mb-4 italic">{testimonial.quote}</p>
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author} 
                      className="w-10 h-10 rounded-full object-cover mr-3"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.author}</h4>
                      <p className="text-sm text-gray-400">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Team;
function useInView({ triggerOnce, threshold }: { triggerOnce: boolean; threshold: number; }) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [triggerOnce, threshold]);

  return [ref, inView] as const;
}
