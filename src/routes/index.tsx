import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Check,
  Layout,
  Zap,
  Shield,
  BarChart3,
  Users,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
const REVIEWS = [
  {
    quote: "We tried three other tools before Clarity. It is the first one our team actually wanted to keep using.",
    author: "Sarah Chen",
    role: "Product Lead, Northwind Studios"
  },
  {
    quote: "Finally, a project management tool that doesn't feel like a full-time job to maintain.",
    author: "Marcus Johnson",
    role: "Engineering Manager, Vercel"
  },
  {
    quote: "The simplicity is its superpower. We ship 30% faster just by avoiding tool fatigue.",
    author: "Elena Rodriguez",
    role: "Founder, Minimal Studio"
  }
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Clarity — Simple project management for focused teams" },
      {
        name: "description",
        content:
          "Clarity helps small teams plan work, track progress, and ship faster without the clutter of complex project management tools.",
      },
      {
        property: "og:title",
        content: "Clarity — Simple project management for focused teams",
      },
      {
        property: "og:description",
        content:
          "Clarity helps small teams plan work, track progress, and ship faster without the clutter of complex project management tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Smart Header State
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  // Review Carousel State
  const [currentReview, setCurrentReview] = useState(0);
  // Scroll Event Listener
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Handle visibility on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down, hide
      } else {
        setIsVisible(true); // Scrolling up, show
      }
      // Handle background styling (blur when scrolled past top)
      setIsScrolled(currentScrollY > 20);
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  // Review Carousel Interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % REVIEWS.length);
    }, 5000); // Switch every 5 seconds
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="flex min-h-screen flex-col bg-background bg-mesh overflow-x-hidden">
      <SpaceDust />
      <header 
        className={`fixed top-0 z-50 w-full transition-transform duration-300 ease-in-out
          ${isScrolled ? "glass-panel" : "bg-transparent"}
          ${isVisible ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2 font-semibold text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Layout className="h-4 w-4" />
            </div>
            Clarity
          </a>

          <nav className="hidden mag-nav text-sm font-medium text-muted-foreground md:flex">
            <a href="#features">
              Features
            </a>
            <a href="#how-it-works">
              How it works
            </a>
            <a href="#pricing">
              Pricing
            </a>
            <a href="#faq">
              FAQ
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button size="sm">Start free trial</Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-medium text-muted-foreground">
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>
                How it works
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <hr className="border-border" />
              <a href="#" className="text-foreground">
                Log in
              </a>
              <a href="#" className="text-foreground">
                Start free trial
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16 relative z-10">
        <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div 
            className="mx-auto max-w-3xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >

            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl">
              <span className="text-gradient">Project management</span> without the noise
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Clarity gives small teams a clean, focused workspace to plan tasks, track progress,
              and ship work together. No bloat, no steep learning curve.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <div className="flex w-full max-w-sm items-center gap-2 sm:w-auto">
                <Input
                  type="email"
                  placeholder="Enter your work email"
                  className="h-11"
                  aria-label="Work email"
                />
                <MagneticWrapper>
                  <Button size="lg" className="shrink-0 animated-border">
                    Get started
                  </Button>
                </MagneticWrapper>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Free 14-day trial. No credit card required.
            </p>
          </motion.div>
        </section>

        <section id="features" className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Everything you need, nothing more
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Built for teams that want to move fast without getting lost in complex workflows.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={<Layout className="h-5 w-5" />}
                title="Simple task boards"
                description="Organize work with drag-and-drop boards that stay out of your way."
              />
              <FeatureCard
                icon={<Zap className="h-5 w-5" />}
                title="Fast prioritization"
                description="Focus on what matters today with clear priorities and due dates."
              />
              <FeatureCard
                icon={<Users className="h-5 w-5" />}
                title="Team collaboration"
                description="Comment, assign, and mention teammates to keep everyone aligned."
              />
              <FeatureCard
                icon={<BarChart3 className="h-5 w-5" />}
                title="Clear progress"
                description="See project health at a glance with lightweight progress tracking."
              />
              <FeatureCard
                icon={<Shield className="h-5 w-5" />}
                title="Private by default"
                description="Your data is encrypted and only visible to people you invite."
              />
              <FeatureCard
                icon={<Check className="h-5 w-5" />}
                title="Zero setup"
                description="Create a project in seconds and invite your team with one link."
              />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Get your team up and running in minutes
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <StepCard
              step="01"
              title="Create a workspace"
              description="Sign up and create a workspace for your team in under a minute."
            />
            <StepCard
              step="02"
              title="Add your projects"
              description="Break work into projects and tasks that everyone can see and own."
            />
            <StepCard
              step="03"
              title="Ship together"
              description="Track progress, remove blockers, and celebrate wins as a team."
            />
          </div>
        </section>

        <section className="border-y border-border bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
            <div className="min-h-[200px] flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <blockquote className="text-2xl font-medium leading-relaxed text-foreground sm:text-3xl">
                    “{REVIEWS[currentReview].quote}”
                  </blockquote>
                  <div className="mt-8">
                    <p className="font-semibold text-foreground">{REVIEWS[currentReview].author}</p>
                    <p className="text-sm text-muted-foreground">{REVIEWS[currentReview].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Pagination Dots */}
            <div className="mt-10 flex justify-center gap-3">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentReview(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === currentReview ? "w-8 bg-primary" : "w-2.5 bg-primary/20 hover:bg-primary/50"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Straightforward pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free, then scale as your team grows.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <PricingCard
              name="Starter"
              price="$0"
              description="For individuals and small side projects."
              features={["Up to 3 projects", "2 team members", "Basic task boards"]}
              cta="Get started free"
              variant="outline"
            />
            <PricingCard
              name="Team"
              price="$12"
              period="/user/month"
              description="For growing teams that need to move faster."
              features={[
                "Unlimited projects",
                "Unlimited team members",
                "Advanced progress tracking",
                "Priority support",
              ]}
              cta="Start free trial"
              variant="highlight"
            />
            <PricingCard
              name="Business"
              price="$29"
              period="/user/month"
              description="For organizations with advanced needs."
              features={[
                "Everything in Team",
                "SSO and audit logs",
                "Custom workflows",
                "Dedicated account manager",
              ]}
              cta="Contact sales"
              variant="outline"
            />
          </div>
        </section>

        <section id="faq" className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
            <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="trial">
                <AccordionTrigger>Is there a free trial?</AccordionTrigger>
                <AccordionContent>
                  Yes. Every paid plan starts with a 14-day free trial. You can also use the
                  Starter plan for free indefinitely.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="change-plan">
                <AccordionTrigger>Can I change plans later?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. You can upgrade or downgrade at any time, and changes take effect on
                  your next billing cycle.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="cancel">
                <AccordionTrigger>How do I cancel?</AccordionTrigger>
                <AccordionContent>
                  You can cancel your subscription from your workspace settings at any time. No
                  cancellation fees or hidden charges.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="data">
                <AccordionTrigger>Where is my data stored?</AccordionTrigger>
                <AccordionContent>
                  Your data is stored in secure, SOC 2 compliant data centers with encryption at
                  rest and in transit.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-8 text-center sm:p-12 lg:p-16">
            <h2 className="text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl">
              Ready to bring clarity to your work?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Join hundreds of teams who have simplified the way they manage projects.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <MagneticWrapper>
                <Button size="lg" className="animated-border">Start your free trial</Button>
              </MagneticWrapper>
              <Button size="lg" variant="outline">
                Talk to sales
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background relative z-10">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <a href="/" className="flex items-center gap-2 font-semibold text-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Layout className="h-4 w-4" />
              </div>
              Clarity
            </a>
            <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground">
                Terms
              </a>
              <a href="#" className="hover:text-foreground">
                Security
              </a>
              <a href="#" className="hover:text-foreground">
                Contact
              </a>
            </nav>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Clarity, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  index = 0,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
    <Card ref={cardRef} onMouseMove={handleMouseMove} className="spotlight-wrapper glass-panel transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:border-primary/50">
      <CardContent className="p-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground transition-transform duration-300 hover:scale-110">
          {icon}
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
    </motion.div>
  );
}

function StepCard({ step, title, description, index =0 }: { step: string; title: string; description: string; index?:number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="relative rounded-xl spotlight-wrapper glass-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:border-primary/50"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      <span className="text-sm font-semibold text-muted-foreground">{step}</span>
      <h3 className="mt-4 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-muted-foreground">{description}</p>
    </motion.div>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  variant,
  index=0,
}: {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  variant: "outline" | "highlight";
  index?:number;
}) {
  const isHighlight = variant === "highlight";
  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="h-full"
    >
    <Card
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`flex h-full flex-col spotlight-wrapper glass-panel transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:border-primary/50 ${
          isHighlight ? "border-2 border-primary" : ""
        }`}
      >
      <CardContent className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        <div className="mt-4 flex items-baseline">
          <span className="text-4xl font-semibold tracking-tight text-foreground">{price}</span>
          {period && <span className="ml-1 text-sm text-muted-foreground">{period}</span>}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <ul className="mt-6 flex-1 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          className="mt-8 w-full"
          variant={isHighlight ? "default" : "outline"}
        >
          {cta}
        </Button>
      </CardContent>
    </Card>
    </motion.div>
  );
}

function SpaceDust() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    // Generate 75 particles with random attributes for a twinkling/floating effect
    const newParticles = Array.from({ length: 75 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // random percentage for left
      y: Math.random() * 100, // random percentage for top
      size: Math.random() * 2 + 1, // random size between 1px and 3px
      duration: Math.random() * 4 + 3, // random duration between 3s and 7s
      delay: Math.random() * 5, // random delay up to 5s
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -15, 0, 15, 0], // Gentle float up and down
            x: [0, 10, 0, -10, 0], // Gentle float left and right
            opacity: [0, 0.7, 0],  // Twinkling effect
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function MagneticWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3); // Pull strength multiplier
    y.set(middleY * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: smoothX, y: smoothY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
