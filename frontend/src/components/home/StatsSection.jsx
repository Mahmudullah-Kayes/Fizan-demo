import { useState, useEffect, useRef } from 'react';
import { 
  TruckIcon, 
  ChatBubbleLeftRightIcon, 
  PhoneIcon, 
  ShieldCheckIcon, 
  CreditCardIcon 
} from '@heroicons/react/24/outline';

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const services = [
    {
      id: 1,
      icon: TruckIcon,
      title: 'Free Delivery',
      description: 'On grocery orders over 1000৳'
    },
    {
      id: 2,
      icon: ChatBubbleLeftRightIcon,
      title: 'Fresh Guarantee',
      description: 'Quality checked products'
    },
    {
      id: 3,
      icon: ShieldCheckIcon,
      title: 'Safe Packaging',
      description: 'Hygienic food handling'
    },
    {
      id: 4,
      icon: CreditCardIcon,
      title: 'Easy Payment',
      description: 'Multiple payment methods'
    }
  ];

  // Intersection Observer for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            // Reset animation when element goes out of view
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className={`stats-section py-20 bg-white transition-all duration-1200 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="flex items-start space-x-4"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-slate-700" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed text-base">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
