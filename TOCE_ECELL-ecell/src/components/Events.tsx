import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const Events: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

  const events = [
    {
      title: 'E-Summit 2025',
      date: 'March 15-16, 2025',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Annual flagship event featuring keynote speeches, panel discussions, and workshops by industry leaders and successful entrepreneurs.',
      tags: ['Conference', 'Networking']
    },
    {
      title: 'Startup Bootcamp',
      date: 'May 10-12, 2025',
      image: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Intensive 3-day program designed to help aspiring entrepreneurs validate their ideas and build a minimum viable product.',
      tags: ['Workshop', 'Mentorship']
    },
    {
      title: 'Pitch Perfect',
      date: 'July 25, 2025',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Pitch competition where startups present their ideas to a panel of investors and industry experts for feedback and potential funding.',
      tags: ['Competition', 'Funding']
    },
    {
      title: 'Innovation Challenge',
      date: 'September 5-6, 2025',
      image: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Hackathon-style event challenging participants to develop innovative solutions to real-world problems within 24 hours.',
      tags: ['Hackathon', 'Innovation']
    },
    {
      title: 'Mentor Connect',
      date: 'November 18, 2025',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      description: 'Networking event connecting aspiring entrepreneurs with experienced mentors from various industries for guidance and support.',
      tags: ['Networking', 'Mentorship']
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="events" className="py-20 bg-black relative" ref={sectionRef}>
      {/* Animated background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute w-full h-full">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-orange-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 1,
              }}
            />
          ))}
        </div>
      </div>
      
      <motion.div 
        className="container mx-auto px-4 md:px-6 relative z-10"
        style={{ opacity }}
      >
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800 bg-opacity-70 backdrop-blur text-sm text-gray-300 mb-6"
          >
            <Calendar size={16} className="text-orange-500 mr-2" />
            <span>Mark Your Calendar</span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Our <span className="text-shimmer">Events</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="max-w-3xl mx-auto text-gray-300"
          >
            We organize various events throughout the year to promote entrepreneurship and innovation among students.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ { opacity: 1 } }
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Swiper
            modules={[Pagination, Autoplay, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                effect: "slide",
              },
              1024: {
                slidesPerView: 3,
                effect: "coverflow",
              },
            }}
            className="pb-12"
          >
            {events.map((event, index) => (
              <SwiperSlide key={index}>
                <motion.div 
                  className="event-card bg-gray-800 rounded-lg overflow-hidden h-full gradient-border"
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black opacity-60"></div>
                    <div className="absolute bottom-0 left-0 p-4">
                      <div className="flex gap-2">
                        {event.tags.map((tag, i) => (
                          <span key={i} className="text-xs bg-orange-600 bg-opacity-80 px-2 py-1 rounded-full text-white">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                    <div className="flex items-center text-orange-500 mb-4">
                      <Calendar size={16} className="mr-2" />
                      <p>{event.date}</p>
                    </div>
                    <p className="text-gray-400 mb-4">{event.description}</p>
                    <motion.a 
                      href="#contact"
                      className="inline-flex items-center text-orange-500 hover:text-orange-400 transition-colors duration-300"
                      whileHover={{ x: 5 }}
                    >
                      Learn more <ArrowRight size={16} className="ml-1" />
                    </motion.a>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ { opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <motion.a 
            href="#contact" 
            className="btn-hover-effect inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Register for Events</span>
            <Sparkles size={18} className="ml-2" />
          </motion.a>
        </motion.div>
        
        {/* Upcoming events timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ { opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-semibold mb-8 text-center">Event Timeline</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-800"></div>
            
            {/* Timeline events */}
            <div className="space-y-12">
              {events.slice(0, 3).map((event, index) => (
                <motion.div 
                  key={index}
                  className="relative"
                  initial={{ opacity: 0 }}
                  animate={ { opacity: 1 }}
                  transition={{  duration: 0.3, delay: 0.2 }}
                >
                  <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                      <motion.div
                        whileHover={{ scale: 1.03 }}
                        className="bg-gray-800 p-4 rounded-lg glass-effect"
                      >
                        <h4 className="text-lg font-semibold">{event.title}</h4>
                        <p className="text-orange-500 text-sm">{event.date}</p>
                        <p className="text-gray-400 text-sm mt-2">{event.description.substring(0, 80)}...</p>
                      </motion.div>
                    </div>
                    
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-600 rounded-full border-4 border-gray-900"></div>
                    
                    <div className="w-1/2"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Events;