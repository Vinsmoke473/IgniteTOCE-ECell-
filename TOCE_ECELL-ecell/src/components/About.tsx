import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Lightbulb, Users, TrendingUp, Award, Sparkles } from 'lucide-react';

const About: React.FC = () => {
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
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  const features = [
    {
      icon: <Lightbulb size={32} />,
      title: 'Innovation',
      description: 'Fostering innovative ideas and solutions to real-world problems',
    },
    {
      icon: <Users size={32} />,
      title: 'Community',
      description: 'Building a strong network of entrepreneurs and mentors',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Growth',
      description: 'Supporting startups from ideation to execution and scaling',
    },
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'Striving for excellence in entrepreneurship and leadership',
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
    <section id="about" className="py-20 bg-gray-900 relative" ref={sectionRef}>
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-20 h-20 border border-orange-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `scale(${Math.random() * 3})`,
                opacity: Math.random() * 0.3
              }}
            ></div>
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
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800 bg-opacity-70 backdrop-blur text-sm text-gray-300 mb-6"
          >
            <Sparkles size={16} className="text-orange-500 mr-2" />
            <span>Discover Our Mission</span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            About <span className="text-shimmer">E-Cell</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="max-w-3xl mx-auto text-gray-300"
          >
            The Entrepreneurship Cell is a student-run organization dedicated to fostering the spirit of entrepreneurship among students. We aim to promote innovation, creativity, and entrepreneurial thinking through various events, workshops, and initiatives.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="card-hover-border bg-gray-800 rounded-lg p-6 text-center hover:bg-gray-700 transition-colors duration-300"
            >
              <motion.div 
                className="text-orange-500 mb-4 flex justify-center"
                whileHover={{ 
                  rotate: [0, 10, -10, 0],
                  transition: { duration: 0.5 }
                }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center glass-effect p-8 rounded-xl"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="max-w-3xl mx-auto text-gray-300">
              To create a vibrant ecosystem that nurtures entrepreneurial mindset and provides a platform for students to transform their innovative ideas into successful ventures.
            </p>
          </motion.div>
        </motion.div>
        
        {/* Stats counter */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={ { opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          <CounterItem value={500} label="Startups Incubated" />
          <CounterItem value={1000} label="Events Organized" />
          <CounterItem value={50} label="Industry Partners" />
          <CounterItem value={10000} label="Student Participants" />
        </motion.div>
      </motion.div>
    </section>
  );
};

interface CounterItemProps {
  value: number;
  label: string;
}

const CounterItem: React.FC<CounterItemProps> = ({ value, label }) => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  
  return (
    <motion.div 
      ref={ref}
      className="text-center p-4 rounded-lg bg-gray-800 bg-opacity-50"
      whileHover={{ scale: 1.05 }}
    >
      <motion.h4 
        className="text-3xl md:text-4xl font-bold text-orange-500"
        initial={{ opacity: 0 }}
        animate={inView ? { 
          opacity: 1,
          transition: { duration: 0.5 }
        } : { opacity: 0 }}
      >
        <Counter from={0} to={value} />+
      </motion.h4>
      <p className="text-gray-300">{label}</p>
    </motion.div>
  );
};

interface CounterProps {
  from: number;
  to: number;
}

const Counter: React.FC<CounterProps> = ({ from, to }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={ { opacity: 1 }}
    >
      {inView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <CountUp from={from} to={to} duration={2.5} />
        </motion.span>
      ) : (
        <span>0</span>
      )}
    </motion.span>
  );
};

// Simple CountUp component
const CountUp: React.FC<{ from: number; to: number; duration: number }> = ({ from, to, duration }) => {
  const [count, setCount] = React.useState(from);
  
  React.useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };
    
    animationFrame = requestAnimationFrame(updateCount);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [from, to, duration]);
  
  return <>{count}</>;
};

export default About;