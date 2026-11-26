import React, { useState, useEffect, useRef } from 'react';
import { Leaf, Truck, Users, ShieldCheck } from 'lucide-react';

export default function TrustBar() {
  const [count, setCount] = useState(5000);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = 5000;
          const duration = 1200;
          const stepTime = 20;
          const increment = end / (duration / stepTime);

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const pillars = [
    {
      icon: Leaf,
      title: '100% Organic Compost',
      subtitle: 'Natural ingredients, zero synthetic fillers',
    },
    {
      icon: Truck,
      title: 'Island-Wide Delivery',
      subtitle: 'Available across Sri Lanka on bulk & retail orders',
    },
    {
      icon: Users,
      title: `${count.toLocaleString()}+ Gardeners`,
      subtitle: 'Trusted by home growers & nurseries since 2003',
    },
    {
      icon: ShieldCheck,
      title: 'Authorized Distributor',
      subtitle: 'Genuine Unipower, Yara & CIC stock',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-primary-900 border-t border-white/10 py-7 md:py-9 relative z-10"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/10 text-white">
          {pillars.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex items-start sm:items-center gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-harvest-300 shrink-0">
                <Icon size={20} />
              </div>
              <div>
                <strong className="block text-sm sm:text-base font-semibold text-white leading-snug">
                  {title}
                </strong>
                <span className="text-xs text-primary-200/80 block mt-0.5 leading-relaxed">
                  {subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
