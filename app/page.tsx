"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Clock,
  Users,
  User,
  Gamepad2,
  Scroll,
  Map,
  Droplet,
  EyeOff,
  ChevronRight,
  Music,
  Play,
  Sparkles,
  MessageCircleOff,
  LucideIcon,
} from "lucide-react";

// --- Types & Interfaces ---
interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: string;
  color?: string;
  badgeBg?: string;
}

interface InfoItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: string;
  bg: string;
}

interface LevelItem {
  title: string;
  desc: string;
  icon: LucideIcon;
  gradient: string;
  tags: string[];
  color: string;
}

/* STREAMING_CHUNK:Data Configurations */
// --- Data & Configurations ---
const infoItems: InfoItem[] = [
  {
    icon: Clock,
    title: "活動時間",
    desc: "60 分鐘",
    color: "text-amber-500",
    bg: "bg-amber-100",
  },
  {
    icon: User,
    title: "適合年齡",
    desc: "國小學童",
    color: "text-blue-500",
    bg: "bg-blue-100",
  },
  {
    icon: Users,
    title: "活動人數",
    desc: "多人分組",
    color: "text-purple-500",
    bg: "bg-purple-100",
  },
  {
    icon: Gamepad2,
    title: "活動類型",
    desc: "解謎 / 合作",
    color: "text-rose-500",
    bg: "bg-rose-100",
  },
];

const levelItems: LevelItem[] = [
  {
    title: "混亂的宴席",
    desc: "不能說話！只能靠肢體語言排列座位，考驗無聲的默契與合作。",
    icon: MessageCircleOff,
    gradient: "from-pink-400 to-rose-400",
    tags: ["合作", "肢體表達"],
    color: "pink",
  },
  {
    title: "尋找婚宴材料",
    desc: "在會場中尋寶解謎，找出隱藏的關鍵道具與線索。",
    icon: Map,
    gradient: "from-emerald-400 to-teal-400",
    tags: ["尋寶", "解謎"],
    color: "emerald",
  },
  {
    title: "搬滿水缸",
    desc: "接力運水挑戰！必須保護水源不漏出，展現團隊的信任與穩定。",
    icon: Droplet,
    gradient: "from-cyan-400 to-blue-500",
    tags: ["接力", "團隊合作"],
    color: "blue",
  },
  {
    title: "僕人的信任",
    desc: "矇眼迷宮！一名隊友矇眼，其他隊友用聲音引導，抵達終點。",
    icon: EyeOff,
    gradient: "from-purple-400 to-indigo-500",
    tags: ["信任", "聲音引導"],
    color: "purple",
  },
];

/* STREAMING_CHUNK:Section Heading Component */
// --- Components ---
const SectionHeading = ({
  children,
  subtitle,
  color = "text-purple-600",
  badgeBg = "bg-purple-100",
}: SectionHeadingProps) => (
  <div className="text-center mb-16 relative flex flex-col items-center">
    {subtitle && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`inline-block px-5 py-2 rounded-full font-bold tracking-widest text-sm uppercase mb-4 shadow-sm border border-white/50 ${color} ${badgeBg}`}
      >
        {subtitle}
      </motion.div>
    )}
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight"
    >
      {children}
    </motion.h2>
  </div>
);

/* STREAMING_CHUNK:Main App Component and State Setup */
export default function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  // Handle smooth scrolling for buttons
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handle actual audio play/pause
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlayingMusic) {
      audioRef.current.pause();
    } else {
      audioRef.current
        .play()
        .catch((e) => console.log("Audio playback failed:", e));
    }
    setIsPlayingMusic(!isPlayingMusic);
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen overflow-x-hidden selection:bg-purple-400 selection:text-white">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600;800;900&family=Nunito:wght@400;700;900&display=swap');
        .font-sans { font-family: 'Nunito', 'Noto Sans TC', sans-serif; }
      `,
        }}
      />

      {/* Hidden Audio Element */}
      <audio ref={audioRef} loop>
        <source
          src="https://assets.mixkit.co/music/preview/mixkit-feeling-happy-5.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Floating Audio Button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 bg-white border border-slate-100 p-4 rounded-full shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] text-purple-600 hover:scale-110 hover:bg-purple-50 transition-all duration-300 flex items-center justify-center"
        title={isPlayingMusic ? "暫停音樂" : "播放音樂"}
      >
        {isPlayingMusic ? (
          <Music size={24} className="animate-pulse text-purple-600" />
        ) : (
          <Play size={24} className="ml-1" />
        )}
      </button>

      {/* STREAMING_CHUNK:Hero Section Rendering */}
      {/* Hero Section (Pure CSS Gradients & Animations) */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 z-0 flex items-center justify-center"
        >
          {/* Animated Background Gradients */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900" />

          {/* Glowing Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-purple-600 rounded-full mix-blend-screen filter blur-[100px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, 100, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-blue-600 rounded-full mix-blend-screen filter blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
              y: [0, -50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 w-[30vw] h-[30vw] bg-yellow-500 rounded-full mix-blend-screen filter blur-[80px]"
          />

          {/* Subtle Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </motion.div>

        <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse" />
            <span className="font-bold text-sm uppercase tracking-widest">
              約翰福音 · 迦拿婚宴
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 tracking-tight leading-tight drop-shadow-2xl"
          >
            婚宴中的
            <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 drop-shadow-none">
              僕人
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl text-white/90 font-bold mb-10 flex items-center justify-center gap-3 drop-shadow-md"
          >
            「照著祂的話去做吧！」{" "}
            <Sparkles className="text-yellow-400" size={32} />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
          >
            {/* Added scroll event to Start Adventure Button */}
            <button
              onClick={() => scrollToSection("levels")}
              className="w-full sm:w-auto text-lg px-8 py-4 bg-yellow-400 text-slate-900 font-black rounded-[1.5rem] shadow-[0_0_40px_rgba(250,204,21,0.4)] hover:-translate-y-1 hover:bg-yellow-300 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              開始冒險 <ChevronRight size={20} />
            </button>
            {/* Added scroll event to View Activity Button */}
            <button
              onClick={() => scrollToSection("flow")}
              className="w-full sm:w-auto text-lg px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-[1.5rem] border border-white/30 hover:-translate-y-1 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              查看活動 <Scroll size={20} />
            </button>
          </motion.div>
        </div>

        {/* Transition wave to next section */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent z-20 pointer-events-none" />
      </section>

      {/* STREAMING_CHUNK:Info Cards Section */}
      {/* Info Cards Section */}
      <section className="py-20 relative z-30 -mt-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {infoItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col items-center text-center transition-all duration-300"
              >
                <div
                  className={`p-4 rounded-[1.2rem] ${item.bg} mb-5 ${item.color}`}
                >
                  <item.icon size={36} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-800 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-slate-500 font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STREAMING_CHUNK:Story Background Section */}
      {/* Story Background Section */}
      <section id="story" className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Story Background"
            color="text-amber-600"
            badgeBg="bg-amber-50"
          >
            宴席的危機 😱
          </SectionHeading>

          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-5xl mx-auto">
            {/* CSS-only Book/Scroll Illustration */}
            <motion.div
              initial={{ opacity: 0, rotate: -3, x: -50 }}
              whileInView={{ opacity: 1, rotate: 0, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative group w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-orange-100 rounded-[3rem] transform translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500" />
              <div className="relative z-10 rounded-[3rem] w-full aspect-square shadow-2xl border-4 border-white bg-gradient-to-br from-[#FFFBF0] to-[#FFE8B3] flex items-center justify-center overflow-hidden">
                {/* Decorative CSS elements inside the "book" */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.1)_0%,transparent_60%)] pointer-events-none"
                />
                <div className="absolute top-8 left-8 right-8 bottom-8 border border-amber-200 rounded-[2rem] border-dashed" />

                {/* Icon Composition */}
                <div className="relative text-amber-500 flex flex-col items-center">
                  <Scroll
                    size={120}
                    strokeWidth={1.5}
                    className="drop-shadow-lg mb-6"
                  />
                  <div className="flex gap-4">
                    <Droplet
                      size={40}
                      className="text-purple-400 animate-bounce"
                      style={{ animationDelay: "0s" }}
                    />
                    <Droplet
                      size={40}
                      className="text-purple-500 animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <Droplet
                      size={40}
                      className="text-purple-600 animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-8"
            >
              <p className="text-3xl font-black text-slate-800 leading-relaxed tracking-tight">
                「糟糕！婚宴中的葡萄汁不夠了！」 🍇
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                原本歡樂的迦拿婚宴遇上了大麻煩，管宴席的人焦急萬分。馬利亞告訴我們：
                <strong className="text-purple-600 bg-purple-50 px-3 py-1 rounded-full text-sm ml-1 border border-purple-100">
                  「祂告訴你們什麼，你們就做吧。」
                </strong>
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                現在，你們被選為這場婚宴的僕人。必須發揮團隊精神，克服重重困難，完成六口大石缸的考驗！
                🌟
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STREAMING_CHUNK:Levels Section */}
      {/* Levels Section */}
      <section id="levels" className="py-32 bg-slate-50 relative scroll-mt-10">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="4 Adventure Stages"
            color="text-blue-600"
            badgeBg="bg-blue-50"
          >
            四大關卡挑戰 ⚔️
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {levelItems.map((level, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col sm:flex-row transition-all duration-300 group"
              >
                {/* CSS-only Level Graphic */}
                <div
                  className={`sm:w-2/5 h-48 sm:h-auto relative overflow-hidden bg-gradient-to-br ${level.gradient} flex items-center justify-center p-8`}
                >
                  {/* Background massive icon */}
                  <level.icon className="absolute w-40 h-40 text-white opacity-20 transform -rotate-12 group-hover:scale-125 transition-transform duration-700" />

                  {/* Foreground glowing icon */}
                  <div className="relative z-10 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-[1.5rem] flex items-center justify-center border border-white/30 shadow-xl group-hover:scale-110 transition-transform duration-500">
                    <level.icon size={40} className="text-white" />
                  </div>

                  {/* Light effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                </div>

                <div className="sm:w-3/5 p-8 flex flex-col justify-center">
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {level.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-600 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-3">
                    {level.title}
                  </h3>
                  <p className="text-slate-500 font-medium text-sm md:text-base">
                    {level.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STREAMING_CHUNK:Interactive Jars Section */}
      {/* Final Mission Section (Interactive Jars) */}
      <section
        id="interactive"
        className="py-24 bg-gradient-to-b from-white to-purple-50 relative"
      >
        <div className="container mx-auto px-6 text-center">
          <SectionHeading
            subtitle="The Miracle"
            color="text-purple-600"
            badgeBg="bg-white"
          >
            最終任務：六口石缸 🏺
          </SectionHeading>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-16 font-medium">
            當所有隊伍齊心協力注滿水缸，奇蹟即將發生。
            <br />
            點擊下方可愛的石缸，把它們通通注滿吧！
          </p>
          <JarsInteractive />
        </div>
      </section>

      {/* STREAMING_CHUNK:Event Flow Section */}
      {/* Flow Section */}
      <section id="flow" className="py-24 bg-white relative scroll-mt-10">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Event Flow"
            color="text-blue-500"
            badgeBg="bg-blue-50"
          >
            活動流程 🛤️
          </SectionHeading>
          <div className="max-w-5xl mx-auto relative mt-16">
            <div className="hidden lg:block absolute top-8 left-0 w-full h-2 bg-slate-100 rounded-full" />

            <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0 relative z-10">
              {["開場劇情", "分組出發", "四大關卡", "最終任務", "頒獎分享"].map(
                (step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col items-center group w-full lg:w-auto"
                  >
                    {idx !== 0 && (
                      <div className="lg:hidden h-12 w-2 bg-slate-100 my-2 rounded-full" />
                    )}

                    <div className="w-16 h-16 rounded-[1.5rem] bg-white border-2 border-slate-100 flex items-center justify-center text-2xl font-black text-slate-400 mb-4 shadow-sm group-hover:scale-110 group-hover:border-blue-400 group-hover:text-blue-500 transition-all duration-300">
                      {idx + 1}
                    </div>
                    <div className="text-lg font-bold text-slate-700 bg-slate-50 px-6 py-2 rounded-full border border-slate-100">
                      {step}
                    </div>
                  </motion.div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* STREAMING_CHUNK:Footer */}
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 text-center mt-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-slate-800 rounded-[1.5rem] flex items-center justify-center mb-8 rotate-3">
              <Scroll className="text-yellow-400" size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
              「祂告訴你們什麼，你們就做吧。」
            </h2>
            <p className="text-lg text-yellow-100 font-bold bg-slate-800 px-6 py-2 rounded-full">
              — 約翰福音 2:5
            </p>
          </motion.div>

          <div className="w-24 h-1 bg-slate-800 rounded-full mx-auto mb-10" />
          <p className="text-sm text-slate-500 font-bold tracking-widest">
            © {new Date().getFullYear()} 兒童教會活動 - 婚宴中的僕人
          </p>
        </div>
      </footer>
    </div>
  );
}

/* STREAMING_CHUNK:JarsInteractive Component */
// --- Sub-components ---
function JarsInteractive() {
  const [filledJars, setFilledJars] = useState<number>(0);
  const isComplete: boolean = filledJars === 6;

  const handleFill = (): void => {
    if (filledJars < 6) setFilledJars((prev) => prev + 1);
  };

  return (
    <div className="relative">
      <div className="max-w-md mx-auto mb-12 bg-white rounded-full h-6 p-1.5 shadow-inner border border-slate-100">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(filledJars / 6) * 100}%` }}
          transition={{ type: "spring", bounce: 0 }}
        />
      </div>

      {/* Changed to Grid layout for perfect responsive alignment */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 place-items-center gap-4 md:gap-6 max-w-5xl mx-auto">
        {[...Array(6)].map((_, i) => {
          const isFilled: boolean = i < filledJars;
          return (
            <motion.div
              key={i}
              whileHover={!isComplete ? { scale: 1.05 } : {}}
              whileTap={!isComplete ? { scale: 0.95 } : {}}
              onClick={handleFill}
              className={`relative cursor-pointer w-full aspect-[3/4] max-w-[140px] rounded-b-[2rem] rounded-t-[1.5rem] border-[6px] flex items-end overflow-hidden transition-all duration-300 bg-white select-none
                ${isFilled ? "border-purple-400 shadow-[0_10px_30px_rgba(167,139,250,0.3)]" : "border-slate-200 shadow-sm"}
              `}
            >
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 z-30 font-black text-2xl opacity-30 text-slate-800 pointer-events-none">
                {isFilled ? "^‿^" : "O_O"}
              </div>

              <AnimatePresence>
                {isFilled && (
                  <motion.div
                    initial={{ height: "0%" }}
                    animate={{ height: "90%" }}
                    className="w-full bg-gradient-to-t from-purple-600 to-purple-400 relative z-10"
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: "easeInOut",
                      }}
                      className="absolute top-2 left-4 w-4 h-4 bg-white/30 rounded-full"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-16 p-8 bg-white rounded-[2.5rem] inline-block shadow-xl border border-slate-100"
          >
            <Sparkles className="text-yellow-400 mx-auto mb-4" size={48} />
            <h3 className="text-3xl font-black text-purple-600 mb-3 tracking-tight">
              神蹟發生了！ 🎉
            </h3>
            <p className="text-slate-600 text-lg font-bold">
              你們的合作，讓平凡的水變成了上好的葡萄汁！
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!isComplete && (
        <p className="mt-12 text-purple-500 font-bold animate-pulse bg-white inline-block px-6 py-2 rounded-full shadow-sm border border-slate-100">
          👆 點擊上面的空石缸注滿水
        </p>
      )}
    </div>
  );
}
