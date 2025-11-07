import recharge from '../../assets/partners/recharge.png';
import border from '../../assets/partners/border.png';
import inspire from '../../assets/partners/inspire.png';
import minty from '../../assets/partners/minty.png';
import snowflake from '../../assets/partners/snowflake.png';
import sitemark from '../../assets/partners/sitemark.png';
import image1 from '../../assets/aboutdata/image1.jpg';
import image2 from '../../assets/aboutdata/image2.jpg';
import image3 from '../../assets/aboutdata/image3.jpg';
import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import Lights from '../../Components/Lights';
import Lightning from '../../Components/Lightning';
import Earth from '../../Components/Earth';
import { motion } from 'framer-motion';
import image24 from "../../assets/services/image24.png";
import image10 from "../../assets/services/image10.jpg";
import image25 from "../../assets/services/image25.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

const services = [
  {
    title: 'Mobile App Development',
    description: `We develop sleek and high-performing mobile apps tailored for both iOS and Android platforms. Our services span native development, cross-platform capabilities, intuitive UI/UX design, and continuous support to keep your app aligned with evolving technology trends.`,
    gradient: 'from-purple-600 to-black'
  },
  {
    title: 'Web Design & Development',
    description: `Our team crafts responsive and engaging websites that offer seamless experiences across all screen sizes. Leveraging modern technologies and innovative design, we build visually appealing websites that convert visitors and align with your strategic goals.`,
    gradient: 'from-pink-600 to-black'
  },
  {
    title: 'Software Testing Service',
    description: `Deliver bug-free software with our all-inclusive testing services. From functionality and performance to security and automation, our QA specialists ensure your product is dependable, safe, and provides an exceptional user experience before going live.`,
    gradient: 'from-blue-600 to-black'
  },
];

const partners = [
  { name: 'Recharge', img: recharge },
  { name: 'Inspire', img: border },
  { name: 'Minty', img: inspire },
  { name: 'Sitemark', img: minty },
  { name: 'Snowflake', img: snowflake },
  { name: 'Border', img: sitemark },
  { name: 'Border', img: recharge },
  { name: 'Border', img: border },
];

const aboutData = [
  {
    title: 'User-Friendly Websites',
    description:
      'Create websites that are visually appealing, user-centric, and simple to explore. Guarantee consistent user experiences across various devices and screen resolutions.',
    img: image25,
    gradient: 'from-purple-400 to-black',
  },
  {
    title: 'Deliver Business Value',
    description:
      "Match design decisions to business goals—be it conversions, outreach, or retention. Use attention-grabbing CTAs and impactful design strategies smartly.",
    img: image24,
    gradient: 'from-blue-600 to-black',
  },
  {
    title: 'Optimize Performance',
    description:
      'Build websites with quick load speeds, fluid usability, and few glitches. Apply mobile responsiveness, SEO strategies, and inclusive web standards effectively.',
    img: image10,
    gradient: 'from-pink-500 to-black',
  },
];

function BenefitsGSAP() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const underlineRef = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 40,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 75%" },
      });

      gsap.fromTo(
        underlineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: containerRef.current, start: "top 70%" } }
      );

      gsap.from(listRef.current, {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 68%" },
      });

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          y: 48,
          duration: 0.7,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
        const tl = gsap.timeline({ paused: true });
        tl.to(el, { y: -6, scale: 1.02, duration: 0.25, ease: "power2.out" });
        el.addEventListener("mouseenter", () => tl.play());
        el.addEventListener("mouseleave", () => tl.reverse());
      });

      gsap.to(containerRef.current, {
        backgroundPosition: "100% 0",
        duration: 20,
        ease: "none",
        repeat: -1,
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const data = [
    { title: "Professional Designs", desc: "A web design company creates unique, tailor-made websites that reflect your brand identity. Unlike generic templates, a custom design sets." },
    { title: "User-Friendly", desc: "With most web traffic coming from mobile devices, a web design company ensures your site is fully responsive and optimized for all screen sizes." },
    { title: "SEO Optimization", desc: "A beautifully designed website is useless if no one can find it. Web design companies incorporate SEO best practices, optimizing your site structure, speed, and content." },
    { title: "Faster Loading", desc: "Slow websites frustrate users and lead to high bounce rates. Professional web designers optimize your site's performance, ensuring fast loading times." },
  ];

  return (
    <section ref={containerRef} className="w-full bg-gradient-to-r from-blue-900 via-black to-purple-900 bg-[length:200%_200%] text-white px-6 md:px-8 py-14 sm:py-16">
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-10">
        <div className="w-full lg:w-2/5 space-y-3">
          <h2 ref={titleRef} className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight">The Benefits</h2>
          <div ref={underlineRef} className="h-1 w-28 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500" />
        </div>
        <div ref={listRef} className="w-full lg:w-3/5 space-y-6 sm:space-y-8">
          {data.map((item, idx) => (
            <div
              key={item.title}
              ref={(el) => (itemRefs.current[idx] = el)}
              className="group rounded-2xl p-5 md:p-6 border border-white/10 bg-white/5 backdrop-blur-md transition-[transform,box-shadow,background] duration-300 hover:shadow-[0_10px_40px_rgba(59,130,246,0.25)]"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 h-3 w-3 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-300 group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold group-hover:text-blue-300 transition-colors">{item.title}</h3>
                  <p className="mt-2 text-base sm:text-lg md:text-xl text-gray-300 group-hover:text-gray-200 transition-colors">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const el = document.getElementById(location.state.scrollTo.substring(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }, [location]);

  return (
    <div id="home" className="text-white font-sans">
      <div className="fixed w-full h-screen bg-black overflow-hidden">
        <Canvas className="pointer-events-none touch-none" camera={{ position: [0, 0, 6], fov: 45 }}>
          <Lights />
          <Lightning />
          <Earth />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.25} touches={{ rotate: 0, pan: 0, zoom: 0 }} />
          <Stars radius={100} depth={50} count={5000} factor={4} fade />
        </Canvas>
      </div>

      <div className="relative top-20 left-0 w-full h-screen" />
      <div className="absolute w-full h-screen inset-0 flex flex-col items-center justify-center text-white text-center px-4 z-10 pointer-events-none">
        <h1 className="text-[11vw] font-extrabold tracking-wide font-[Host_Grotesk] text-center">PigoPi</h1>
        <p className="text-xl font-[Host_Grotesk] tracking-wider text-center">Your website is - the face of your brand.</p>
      </div>

      <div className="relative z-0">
        <section className="relative w-full overflow-hidden bg-zinc-950">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-3 text-white">
            <div className="mx-auto flex flex-col items-center py-20">
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="bg-gradient-to-r from-yellow-300 via-pink-400 to-blue-400 bg-clip-text text-[9vw] font-extrabold uppercase text-transparent md:text-[4.5vw]"
              >
                Services we offer
              </motion.h2>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500"
              />

              <div className="mt-12 grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
                {services.map((service, idx) => (
                  <motion.div
                    key={service?.title ?? idx}
                    custom={idx}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="group rounded-3xl bg-gradient-to-br p-[1px]"
                    style={{ background: "linear-gradient(135deg, rgba(250,204,21,.5), rgba(236,72,153,.5), rgba(59,130,246,.5))" }}
                  >
                    <div className="rounded-[calc(1.5rem-1px)] bg-zinc-900/80 p-6 backdrop-blur-md md:p-8">
                      <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{service.title}</h3>
                      <p className="mt-3 text-base leading-relaxed text-zinc-300 md:text-lg">{service.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                id="about"
                className="mt-20 bg-gradient-to-r from-yellow-300 via-pink-400 to-blue-400 bg-clip-text text-center text-[8vw] font-extrabold uppercase text-transparent md:text-[4.5vw]"
              >
                The Main Goals of our Company
              </motion.h2>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500"
              />

              <div className="mt-12 grid max-w-7xl grid-cols-1 gap-6 px-1 text-center md:grid-cols-3 md:text-left">
                {aboutData.map((item, index) => (
                  <motion.div
                    key={item?.title ?? index}
                    custom={index}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    whileHover={{ y: -6, scale: 1.02, rotateZ: 0.5, transition: { duration: 0.25 } }}
                    className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-xl backdrop-blur-lg md:p-7"
                    style={{
                      background:
                        item.gradient ||
                        "linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                    }}
                  >
                    <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 220, damping: 18 }} className="mb-4 overflow-hidden rounded-2xl">
                      <img src={item.img} alt={item.title} className="h-60 w-full scale-[1.01] object-cover transition-transform duration-300" />
                    </motion.div>
                    <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">{item.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-zinc-300 md:text-lg">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <BenefitsGSAP />
      </div>
    </div>
  );
};

export default HomePage;
