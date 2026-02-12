import { useEffect, useRef, useState } from "react";

// Reusable animation wrapper
// Wrap any section inside this to make it animate on scroll

function FadeInSection({ children }) {

  const domRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      });
    });

    observer.observe(domRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      style={{
        transform: isVisible ? "translateY(0)" : "translateY(60px)",
        opacity: isVisible ? 1 : 0,
        transition: "all 0.8s ease"
      }}
    >
      {children}
    </div>
  );
}

export default FadeInSection;
