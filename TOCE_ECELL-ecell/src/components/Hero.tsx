import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Zap, Star, Circle } from 'lucide-react';

const Hero: React.FC = () => {
  const mouseRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (mouseRef.current) {
        const x = e.clientX;
        const y = e.clientY;
        
        mouseRef.current.style.left = `${x}px`;
        mouseRef.current.style.top = `${y}px`;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient"></div>
      
      {/* Mouse follower effect */}
      <div 
        ref={mouseRef} 
        className="fixed w-40 h-40 rounded-full bg-orange-600 opacity-10 pointer-events-none z-0"
        style={{ 
          transform: 'translate(-50%, -50%)', 
          filter: 'blur(40px)',
          transition: 'left 0.3s ease-out, top 0.3s ease-out'
        }}
      ></div>
      
      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8,
              type: "spring",
              stiffness: 100
            }}
            className="mb-4 inline-block"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800 bg-opacity-70 backdrop-blur text-sm text-gray-300 mb-6">
              <Zap size={16} className="text-orange-500 mr-2" />
              <span>Empowering Future Entrepreneurs</span>
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Welcome to <span className="gradient-text text-glow">E-Cell</span>
            <motion.span 
              className="absolute -top-1 -right-1 text-orange-500"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <Star size={20} fill="#ff5722" />
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl max-w-3xl mx-auto mb-10 text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Entrepreneurship Cell - Fostering Innovation and Entrepreneurship
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#about" 
              className="btn-hover-effect inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300"
            >
              Explore
            </a>
            <a 
              href="#events" 
              className="inline-block bg-transparent border border-orange-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-orange-600 hover:bg-opacity-10 transition-all duration-300"
            >
              Our Events
            </a>
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8, 
          delay: 0.8,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.2
        }}
      >
        <a href="#about" className="text-white">
          <ChevronDown size={32} />
        </a>
      </motion.div>
      
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-orange-600 opacity-10"
            style={{
              width: Math.random() * 200 + 50,
              height: Math.random() * 200 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(8px)'
            }}
            initial={{ scale: 0 }}
            animate={{ 
              scale: [0, 1, 1.5, 1],
              opacity: [0, 0.1, 0.05, 0],
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{ 
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => {
          const shapes = [
            <Circle key={`circle-${i}`} size={Math.random() * 30 + 10} className="text-orange-500 opacity-20" />,
            <Star key={`star-${i}`} size={Math.random() * 30 + 10} className="text-orange-500 opacity-20" />,
            <div key={`square-${i}`} className="w-6 h-6 border border-orange-500 opacity-20 rotate-45"></div>
          ];
          
          const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
          
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{ 
                y: [0, Math.random() * 100 - 50],
                rotate: [0, 360],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ 
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              {randomShape}
            </motion.div>
          );
        })}
      </div>
      
      {/* Scroll progress indicator */}
      <motion.div 
        className="scroll-indicator"
        style={{ width: '0%' }}
        animate={{ width: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
};

export default Hero;