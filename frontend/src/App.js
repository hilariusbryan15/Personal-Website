import { useState, useEffect } from "react";
import "@/App.css";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, Zap, Target, Radio, ChevronRight, ShoppingCart, Play, Pause } from "lucide-react";

// Asset URLs
const ASSETS = {
  autobotLogo: "https://customer-assets.emergentagent.com/job_34c59bea-2bbe-41cb-8c35-9b27cd9d4eaf/artifacts/u5099sv8_Autobot.png",
  decepticonLogo: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/ilxdr27l_Decepticon_Logo_PNG%285%29.png",
  bumblebeeRobot: "https://customer-assets.emergentagent.com/job_34c59bea-2bbe-41cb-8c35-9b27cd9d4eaf/artifacts/oxqrf8ug_image%20159.png",
  cybertronCity: "https://customer-assets.emergentagent.com/job_34c59bea-2bbe-41cb-8c35-9b27cd9d4eaf/artifacts/3jkf56pv_image%20160.png",
  bumblebeeCar: "https://customer-assets.emergentagent.com/job_34c59bea-2bbe-41cb-8c35-9b27cd9d4eaf/artifacts/3x38j3b2_image%20163.png",
  robotSilhouette: "https://customer-assets.emergentagent.com/job_34c59bea-2bbe-41cb-8c35-9b27cd9d4eaf/artifacts/jpgya720_robot.png",
  // Real-life product showcase images
  showcase1: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/3f5l87fu_WhatsApp%20Image%202026-04-17%20at%2010.41.42%20%281%29.jpeg",
  showcase2: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/ozv4sbu8_WhatsApp%20Image%202026-04-17%20at%2010.41.42.jpeg",
  showcase3: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/ce3rnkxs_WhatsApp%20Image%202026-04-17%20at%2010.41.43.jpeg",
  // Audio files
  audio1: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/80ukfw3t_bumblebee-is-a-brave-soldier-this-is-what-he-would-want.mp3",
  audio2: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/76ssuumw_bumblebee-hurry-it-s-gonna-blow.mp3",
  audio3: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/t7xpln0e_i-am-bumblebee-your-oldest-friend.mp3",
  audio4: "https://customer-assets.emergentagent.com/job_transformer-vault/artifacts/dr5zen1f_i-m-trying-my-best-the-tower-is-interfering-with-my-capabilities.mp3",
};

// Product Showcase Data
const SHOWCASE_DATA = [
  {
    image: "showcase1",
    title: "Urban Reconnaissance",
    description: "Field-tested in Earth's metropolitan sectors. B-127 maintains vigilant watch over human territories.",
    tag: "// Field Operation 001"
  },
  {
    image: "showcase2", 
    title: "Combat Ready",
    description: "Armed and operational. Autobot scout standing by for deployment against Decepticon threats.",
    tag: "// Field Operation 002"
  },
  {
    image: "showcase3",
    title: "Collection Archive",
    description: "Official LEGO Transformers set documented. 950 pieces of precision-engineered Cybertronian tech.",
    tag: "// Archive Record 003"
  }
];

// Character Data
const CHARACTER_DATA = {
  codename: "B-127",
  alias: "Bumblebee",
  faction: "Autobot",
  rank: "Scout / Warrior",
  origin: "Cybertron",
  height: "5.0 meters",
  weight: "1.8 metric tons",
  altMode: "1967 Volkswagen Beetle",
  bio: `Bumblebee, designated B-127, is one of the most courageous and loyal Autobots to ever emerge from the war-torn planet of Cybertron. Despite his smaller stature compared to other Autobots, Bumblebee has proven time and again that size matters little when it comes to bravery and determination.

Originally serving as a scout under Optimus Prime's command, Bumblebee was sent to Earth to establish a base of operations for the Autobots. During his early days on Earth, his voice synthesizer was severely damaged in battle with Blitzwing, forcing him to communicate through radio frequencies and music clips.

Known for his unwavering optimism and fierce protective instincts, Bumblebee has formed deep bonds with human allies, becoming a bridge between the two species. His combat skills, combined with his quick thinking and agility, make him a formidable opponent despite his classification as a scout.`,
  traits: ["Loyal", "Brave", "Resourceful", "Protective", "Optimistic"],
  legoParts: 950,
  legoDimensions: "24cm × 15cm × 12cm",
};

const SKILL_DATA = [
  { skill: "Strength", value: 5, fullMark: 10 },
  { skill: "Intelligence", value: 8, fullMark: 10 },
  { skill: "Speed", value: 7, fullMark: 10 },
  { skill: "Endurance", value: 6, fullMark: 10 },
  { skill: "Rank", value: 7, fullMark: 10 },
  { skill: "Courage", value: 10, fullMark: 10 },
  { skill: "Firepower", value: 3, fullMark: 10 },
  { skill: "Skill", value: 6, fullMark: 10 },
];

const COMBAT_RECORD = {
  missionsCompleted: 247,
  victoriesInCombat: 189,
  rescueOperations: 83,
  yearsActive: "9 million+",
};

const SPECIFICATIONS = [
  { name: "Optic Sensors", description: "Advanced targeting system with night vision" },
  { name: "Arm Cannon", description: "Plasma blaster with variable power settings" },
  { name: "Chest Plate", description: "Reinforced Cybertronian alloy armor" },
  { name: "Voice Modulator", description: "Damaged - uses radio frequencies" },
  { name: "Leg Servos", description: "High-speed locomotion systems" },
  { name: "Battle Mask", description: "Deployable combat face shield" },
];

const MISSION_LOG = [
  { date: "9M BCE", event: "Activated on Cybertron", description: "B-127 came online in Iacon" },
  { date: "8.5M BCE", event: "Joined Autobot Resistance", description: "Recruited by Optimus Prime" },
  { date: "4M BCE", event: "Battle of Tyger Pax", description: "Defended the AllSpark against Decepticons" },
  { date: "1987 CE", event: "Arrived on Earth", description: "Crash-landed in California sector" },
  { date: "1987 CE", event: "Voice Synthesizer Damaged", description: "Battle with Blitzwing" },
  { date: "2007 CE", event: "Mission City Battle", description: "Defended Sam Witwicky against Megatron" },
];

const VOICE_QUOTES = [
  { source: "Optimus Prime", quote: "Bumblebee is a brave soldier. This is what he would want.", audioKey: "audio1" },
  { source: "Bumblebee", quote: "Hurry, it's gonna blow!", audioKey: "audio2" },
  { source: "Bumblebee", quote: "I am Bumblebee, your oldest friend.", audioKey: "audio3" },
  { source: "Bumblebee", quote: "I'm trying my best. The tower is interfering with my capabilities.", audioKey: "audio4" },
];

const ALLIES = [
  { name: "Optimus Prime", role: "Commander", faction: "Autobot" },
  { name: "Ratchet", role: "Medic", faction: "Autobot" },
  { name: "Ironhide", role: "Weapons Specialist", faction: "Autobot" },
];

const ENEMIES = [
  { name: "Megatron", role: "Decepticon Leader", faction: "Decepticon" },
  { name: "Starscream", role: "Air Commander", faction: "Decepticon" },
  { name: "Shockwave", role: "Scientist", faction: "Decepticon" },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// Animated Section wrapper
const AnimatedSection = ({ children, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Top Navigation
const TopNav = () => (
  <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-[#FFD700]/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="font-mono text-[#FFD700] tracking-[0.2em] text-sm uppercase" data-testid="nav-cybertron">
          Cybertron
        </div>
        <img
          src={ASSETS.autobotLogo}
          alt="Autobot Logo"
          className="h-10 w-10 autobot-badge"
          data-testid="nav-autobot-logo"
        />
        <button
          className="px-6 py-2 bg-[#FFD700] text-[#0a0a0f] font-bold uppercase tracking-wider text-sm clip-chamfer-sm pulse-glow hover:bg-[#F5C500] transition-colors"
          data-testid="nav-roll-out-btn"
        >
          Roll Out
        </button>
      </div>
    </div>
  </nav>
);

// Hero Section
const HeroSection = () => (
  <section className="relative min-h-screen pt-16 overflow-hidden retro-grid" data-testid="hero-section">
    {/* Background */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${ASSETS.cybertronCity})` }}
    />
    <div className="absolute inset-0 hero-gradient" />
    <div className="absolute inset-0 scanlines" />

    {/* Content */}
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center min-h-[80vh]">
        {/* Identity Card */}
        <AnimatedSection>
          <div className="data-card clip-chamfer p-6 card-glow" data-testid="identity-card">
            <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
              // Identity Record
            </h3>
            <div className="space-y-4">
              <DataRow label="Codename" value={CHARACTER_DATA.codename} />
              <DataRow label="Alias" value={CHARACTER_DATA.alias} />
              <div className="flex items-center gap-2">
                <span className="text-[#8a8a93] text-xs uppercase tracking-wider w-24">Faction</span>
                <img src={ASSETS.autobotLogo} alt="Autobot" className="h-5 w-5" />
                <span className="text-[#e0e0e0]">{CHARACTER_DATA.faction}</span>
              </div>
              <DataRow label="Rank" value={CHARACTER_DATA.rank} />
              <DataRow label="Origin" value={CHARACTER_DATA.origin} />
            </div>
          </div>
        </AnimatedSection>

        {/* Center - Character Render - 25% larger */}
        <AnimatedSection className="flex justify-center">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src={ASSETS.bumblebeeRobot}
              alt="Bumblebee"
              className="max-h-[625px] object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]"
              data-testid="hero-character-image"
            />
          </motion.div>
        </AnimatedSection>

        {/* Alt Modes Card */}
        <AnimatedSection>
          <div className="data-card clip-chamfer p-6 card-glow" data-testid="alt-modes-card">
            <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
              // Alt Mode
            </h3>
            <img
              src={ASSETS.bumblebeeCar}
              alt="Vehicle Mode"
              className="w-full h-48 object-contain mb-4"
            />
            <p className="text-center text-sm text-[#8a8a93]">
              {CHARACTER_DATA.altMode}
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Character Name Overlay with Exclusion Effect */}
      <div className="absolute bottom-20 left-0 right-0 text-center">
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase glitch-text"
          style={{ 
            fontFamily: "Orbitron, sans-serif",
            mixBlendMode: "exclusion",
            color: "white"
          }}
          data-testid="hero-title"
        >
          Bumblebee
        </h1>
        <p className="text-[#8a8a93] tracking-[0.3em] uppercase text-sm mt-2">
          The Little Autobot Who Could
        </p>
      </div>
    </div>
  </section>
);

// Data Row Component
const DataRow = ({ label, value }) => (
  <div className="flex items-center gap-2">
    <span className="text-[#8a8a93] text-xs uppercase tracking-wider w-24">{label}</span>
    <span className="text-[#e0e0e0]">{value}</span>
  </div>
);

// Bio & Specs Section
const BioSpecsSection = () => (
  <section className="py-20 bg-[#0a0a0f] retro-grid" data-testid="bio-specs-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Bio Column */}
        <motion.div variants={fadeInUp} className="lg:col-span-1">
          <div className="data-card clip-chamfer p-6 h-full card-glow" data-testid="bio-card">
            <h2 className="text-2xl font-bold uppercase text-[#FFD700] mb-4">
              Personnel File
            </h2>
            <p className="text-[#e0e0e0] leading-relaxed text-sm whitespace-pre-line font-medium">
              {CHARACTER_DATA.bio}
            </p>
            <div className="mt-6">
              <h4 className="text-xs text-[#FFD700] tracking-[0.2em] uppercase mb-3">
                Core Traits
              </h4>
              <div className="flex flex-wrap gap-2">
                {CHARACTER_DATA.traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-3 py-1 bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] text-xs uppercase"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* LEGO Parts & Dimensions */}
        <motion.div variants={fadeInUp}>
          <div className="data-card clip-chamfer p-6 card-glow mb-6" data-testid="lego-card">
            <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
              // Construction Data
            </h3>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#FFD700] mb-2">
                {CHARACTER_DATA.legoParts}
              </div>
              <p className="text-xs text-[#8a8a93] uppercase tracking-wider">
                Total Parts
              </p>
            </div>
          </div>
          <div className="data-card clip-chamfer p-6 card-glow" data-testid="dimensions-card">
            <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
              // Dimensions
            </h3>
            <div className="space-y-3">
              <DataRow label="Height" value={CHARACTER_DATA.height} />
              <DataRow label="Weight" value={CHARACTER_DATA.weight} />
              <DataRow label="Scale" value={CHARACTER_DATA.legoDimensions} />
            </div>
          </div>
        </motion.div>

        {/* Combat Record */}
        <motion.div variants={fadeInUp}>
          <div className="data-card clip-chamfer p-6 h-full card-glow" data-testid="combat-record-card">
            <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-6">
              // Combat Record
            </h3>
            <div className="space-y-6">
              <StatDisplay
                icon={<Target className="w-5 h-5" />}
                label="Missions Completed"
                value={COMBAT_RECORD.missionsCompleted}
              />
              <StatDisplay
                icon={<Shield className="w-5 h-5" />}
                label="Combat Victories"
                value={COMBAT_RECORD.victoriesInCombat}
              />
              <StatDisplay
                icon={<Zap className="w-5 h-5" />}
                label="Rescue Operations"
                value={COMBAT_RECORD.rescueOperations}
              />
              <div className="pt-4 border-t border-[#FFD700]/20">
                <p className="text-xs text-[#8a8a93] uppercase tracking-wider">
                  Years Active
                </p>
                <p className="text-2xl font-bold text-[#FFD700]">
                  {COMBAT_RECORD.yearsActive}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// Stat Display Component
const StatDisplay = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="text-[#FFD700]">{icon}</div>
    <div className="flex-1">
      <p className="text-xs text-[#8a8a93] uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-bold text-[#e0e0e0]">{value}</p>
    </div>
  </div>
);

// Skills & Specs Section
const SkillsSpecsSection = () => {
  const [viewMode, setViewMode] = useState("robot");
  const [chartAnimated, setChartAnimated] = useState(false);
  const chartRef = useRef(null);
  const isChartInView = useInView(chartRef, { once: true });

  useEffect(() => {
    if (isChartInView) {
      setTimeout(() => setChartAnimated(true), 100);
    }
  }, [isChartInView]);

  return (
    <section className="py-20 bg-[#121216] retro-grid" data-testid="skills-specs-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Skill Matrix */}
          <motion.div variants={fadeInUp} ref={chartRef}>
            <div className="data-card clip-chamfer p-6 card-glow" data-testid="skill-matrix-card">
              <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
                // Skill Matrix
              </h3>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart 
                    cx="50%" 
                    cy="50%" 
                    outerRadius="70%" 
                    data={chartAnimated ? SKILL_DATA : SKILL_DATA.map(d => ({ ...d, value: 0 }))}
                  >
                    <PolarGrid stroke="rgba(255, 255, 255, 0.15)" />
                    <PolarAngleAxis 
                      dataKey="skill" 
                      tick={{ fill: "#ffffff", fontSize: 11, fontFamily: "Orbitron" }} 
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 10]}
                      tick={{ fill: "#8a8a93", fontSize: 10 }}
                      axisLine={false}
                      tickCount={6}
                    />
                    <Radar
                      name="Skills"
                      dataKey="value"
                      stroke="#C9B037"
                      fill="#C9B037"
                      fillOpacity={0.7}
                      animationDuration={1500}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Specifications */}
          <motion.div variants={fadeInUp}>
            <div className="data-card clip-chamfer p-6 card-glow" data-testid="specifications-card">
              <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
                // System Specifications
              </h3>
              <div className="space-y-4">
                {SPECIFICATIONS.map((spec, index) => (
                  <div key={spec.name} className="relative pl-4 border-l-2 border-[#FFD700]/50">
                    <h4 className="text-[#FFD700] text-sm uppercase">{spec.name}</h4>
                    <p className="text-xs text-[#8a8a93]">{spec.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Vehicle View Toggle */}
          <motion.div variants={fadeInUp}>
            <div className="data-card clip-chamfer p-6 card-glow" data-testid="vehicle-view-card">
              <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-4">
                // Mode Configuration
              </h3>
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setViewMode("robot")}
                  className={`flex-1 py-2 text-xs uppercase tracking-wider transition-all clip-chamfer-sm ${
                    viewMode === "robot"
                      ? "bg-[#FFD700] text-[#0a0a0f]"
                      : "bg-[#1a1a24] text-[#8a8a93] hover:text-[#FFD700]"
                  }`}
                  data-testid="mode-toggle-robot"
                >
                  Robot Mode
                </button>
                <button
                  onClick={() => setViewMode("car")}
                  className={`flex-1 py-2 text-xs uppercase tracking-wider transition-all clip-chamfer-sm ${
                    viewMode === "car"
                      ? "bg-[#FFD700] text-[#0a0a0f]"
                      : "bg-[#1a1a24] text-[#8a8a93] hover:text-[#FFD700]"
                  }`}
                  data-testid="mode-toggle-car"
                >
                  Car Mode
                </button>
              </div>
              <motion.div
                key={viewMode}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex justify-center"
              >
                <img
                  src={viewMode === "robot" ? ASSETS.bumblebeeRobot : ASSETS.bumblebeeCar}
                  alt={viewMode === "robot" ? "Robot Mode" : "Car Mode"}
                  className="max-h-[250px] object-contain"
                  data-testid="mode-image"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Allies & Enemies Section
const AlliesEnemiesSection = () => (
  <section className="py-20 bg-[#0a0a0f] retro-grid" data-testid="allies-enemies-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <AnimatedSection>
        <h2 className="text-3xl font-bold uppercase text-[#FFD700] text-center mb-12">
          Known Associates
        </h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Allies */}
        <AnimatedSection>
          <h3 className="text-[#FFD700] text-xs tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
            <Shield className="w-4 h-4" /> Allies
          </h3>
          <div className="grid gap-4">
            {ALLIES.map((ally) => (
              <div
                key={ally.name}
                className="data-card clip-chamfer-sm p-4 card-glow flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-[#FFD700]/20 flex items-center justify-center">
                  <img src={ASSETS.autobotLogo} alt="Autobot" className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-[#e0e0e0] font-bold">{ally.name}</h4>
                  <p className="text-xs text-[#8a8a93] uppercase">{ally.role}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Enemies */}
        <AnimatedSection>
          <h3 className="text-[#6B1F9F] text-xs tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
            <Target className="w-4 h-4" /> Enemies
          </h3>
          <div className="grid gap-4">
            {ENEMIES.map((enemy) => (
              <div
                key={enemy.name}
                className="bg-[#121216]/90 backdrop-blur-sm border-l-4 border-l-[#6B1F9F] border-t border-r border-b border-[#6B1F9F]/20 clip-chamfer-sm p-4 card-glow flex items-center gap-4 hover:shadow-[0_0_20px_rgba(107,31,159,0.3)] transition-all"
              >
                <div className="w-12 h-12 bg-[#6B1F9F]/20 flex items-center justify-center">
                  <img src={ASSETS.decepticonLogo} alt="Decepticon" className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-[#e0e0e0] font-bold">{enemy.name}</h4>
                  <p className="text-xs text-[#8a8a93] uppercase">{enemy.role}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

// Product Showcase Section
const ProductShowcaseSection = () => (
  <section className="py-20 bg-[#121216] retro-grid" data-testid="product-showcase-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <AnimatedSection>
        <h2 className="text-3xl font-bold uppercase text-[#FFD700] text-center mb-4">
          Field Documentation
        </h2>
        <p className="text-center text-[#8a8a93] text-xs tracking-wider mb-12">
          // Visual records captured during Earth reconnaissance missions
        </p>
      </AnimatedSection>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {SHOWCASE_DATA.map((item, index) => (
          <motion.div key={index} variants={fadeInUp}>
            <div className="data-card clip-chamfer overflow-hidden card-glow group" data-testid={`showcase-card-${index}`}>
              <div className="relative overflow-hidden">
                <img
                  src={ASSETS[item.image]}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-[#FFD700] text-xs tracking-wider">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#FFD700] uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#8a8a93] font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Purchase CTA */}
      <AnimatedSection>
        <div className="mt-12 text-center">
          <a
            href="https://www.lego.com/en-us/product/transformers-bumblebee-10338"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#FFD700] text-[#0a0a0f] font-bold uppercase tracking-wider text-sm clip-chamfer pulse-glow hover:bg-[#F5C500] transition-all"
            data-testid="purchase-cta-btn"
          >
            <ShoppingCart className="w-5 h-5" />
            Acquire Unit - Official LEGO Store
          </a>
          <p className="mt-4 text-xs text-[#8a8a93] tracking-wider">
            // Authorized Cybertronian merchandise outlet
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

// Mission Log Section
const MissionLogSection = () => (
  <section className="py-20 bg-[#121216] retro-grid" data-testid="mission-log-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <AnimatedSection>
        <h2 className="text-3xl font-bold uppercase text-[#FFD700] text-center mb-12">
          Mission Log
        </h2>
      </AnimatedSection>

      <div className="max-w-2xl mx-auto">
        <ScrollArea className="h-[400px] pr-4">
          <div className="relative pl-8">
            <div className="timeline-line" />
            {MISSION_LOG.map((entry, index) => (
              <AnimatedSection key={index}>
                <motion.div
                  className="relative mb-8"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-dot clip-chamfer-sm" style={{ top: "4px" }} />
                  <div className="data-card clip-chamfer-sm p-4 ml-4 card-glow">
                    <span className="text-xs text-[#FFD700] tracking-wider">
                      {entry.date}
                    </span>
                    <h4 className="text-[#e0e0e0] font-bold mt-1">{entry.event}</h4>
                    <p className="text-xs text-[#8a8a93] mt-1">{entry.description}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  </section>
);

// Voice Comms Section with Audio
const VoiceCommsSection = () => {
  const [playingIndex, setPlayingIndex] = useState(null);
  const audioRefs = useRef({});

  const toggleAudio = (index, audioKey) => {
    // Pause any currently playing audio
    if (playingIndex !== null && playingIndex !== index) {
      const prevAudio = audioRefs.current[playingIndex];
      if (prevAudio) {
        prevAudio.pause();
        prevAudio.currentTime = 0;
      }
    }

    const audio = audioRefs.current[index];
    if (audio) {
      if (playingIndex === index) {
        audio.pause();
        setPlayingIndex(null);
      } else {
        audio.play();
        setPlayingIndex(index);
      }
    }
  };

  const handleAudioEnd = (index) => {
    setPlayingIndex(null);
  };

  return (
    <section className="py-20 bg-[#0a0a0f] retro-grid" data-testid="voice-comms-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <h2 className="text-3xl font-bold uppercase text-[#FFD700] text-center mb-4">
            Voice Communications
          </h2>
          <p className="text-center text-[#8a8a93] text-xs tracking-wider mb-12">
            // Audio transmissions recovered from Autobot frequencies
          </p>
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {VOICE_QUOTES.map((quote, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <div className="data-card clip-chamfer p-6 card-glow quote-card h-full border-2 border-[#FFD700]/50">
                {/* Hidden audio element */}
                <audio 
                  ref={el => audioRefs.current[index] = el} 
                  src={ASSETS[quote.audioKey]} 
                  onEnded={() => handleAudioEnd(index)} 
                />
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleAudio(index, quote.audioKey)}
                    className={`w-12 h-12 flex items-center justify-center clip-chamfer-sm transition-all flex-shrink-0 ${
                      playingIndex === index 
                        ? 'bg-[#F5C500] text-[#0a0a0f]' 
                        : 'bg-[#FFD700] text-[#0a0a0f] hover:bg-[#F5C500]'
                    }`}
                    data-testid={`audio-play-btn-${index}`}
                  >
                    {playingIndex === index ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <div>
                    <p className="text-[#e0e0e0] italic mb-3 text-lg">"{quote.quote}"</p>
                    <p className="text-sm text-[#FFD700] tracking-wider font-bold">
                      — {quote.source}
                    </p>
                    <p className="text-xs text-[#8a8a93] mt-2 tracking-wider">
                      // Click to play transmission
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="py-16 bg-[#0a0a0f] border-t border-[#FFD700]/20 retro-grid" data-testid="footer">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col items-center">
        <img
          src={ASSETS.autobotLogo}
          alt="Autobot Logo"
          className="h-20 w-20 mb-6 autobot-badge"
        />
        <div className="text-center">
          <p className="text-xs text-[#FFD700] tracking-[0.3em] uppercase mb-2">
            Classified Document
          </p>
          <p className="text-xs text-[#8a8a93] tracking-wider">
            Autobot Intelligence Division
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <ChevronRight className="w-4 h-4 text-[#FFD700]" />
            <span className="text-xs text-[#8a8a93]">
              Access Level: Prime Directive
            </span>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

// Main App
function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <TopNav />
      <HeroSection />
      <BioSpecsSection />
      <SkillsSpecsSection />
      <ProductShowcaseSection />
      <AlliesEnemiesSection />
      <MissionLogSection />
      <VoiceCommsSection />
      <Footer />
    </div>
  );
}

export default App;
