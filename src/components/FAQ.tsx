import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const FAQ = () => {
  const { ref: faqRef, isVisible: faqVisible } = useScrollAnimation();

  const faqs = [
    {
      question: "What do you do and what are you currently working on?",
      answer:
        "I am a full-stack developer and AI/ML engineer building deployable products that blend MERN development with GenAI and machine learning. I am currently finishing my B.Tech in CSE (AI/ML) at SRM University AP while building end-to-end projects with real-world impact.",
    },
    {
      question: "What kind of projects excite you the most?",
      answer:
        "Projects where AI directly solves meaningful problems for users. I enjoy building interview platforms, learning management systems, job portals, and machine learning systems that combine strong backend architecture with polished user experiences.",
    },
    {
      question: "What tools and technologies do you feel most comfortable with?",
      answer:
        "My core stack includes JavaScript, React.js, Node.js, Express.js, MongoDB, Redux Toolkit, Tailwind CSS, Python, XGBoost, scikit-learn, TensorFlow, and Keras. I also work with Firebase Auth, Google OAuth, OpenRouter, Gemini API, Cloudinary, Razorpay, and Render for full-stack deployment.",
    },
    {
      question: "How do you usually approach a new problem or project?",
      answer:
        "I start with the user problem and the product goal, then design the architecture, implement the working flow, and iterate toward reliability and a polished experience. I like building systems that are practical, scalable, and easy to use.",
    },
    {
      question: "Are you open to internships, research collaborations, or freelance work?",
      answer:
        "Yes — I am actively open to SDE roles, AI/ML internships, full-stack opportunities, and collaborations on impactful projects. The best way to start a conversation is via email at dishadewangan0109@gmail.com or phone at +91-9131752343.",
    },
    {
      question: "Do you contribute to open-source or publish any research?",
      answer:
        "I maintain a growing set of public repositories on GitHub (github.com/DishaDewangan) and enjoy building practical products that combine software engineering and AI. I am also continuing to deepen my knowledge of DSA, system design, and Generative AI through hands-on projects.",
    },
    {
      question: "What sets you apart from other developers?",
      answer:
        "I bring together strong fundamentals in software development and AI/ML with the ability to ship polished products end-to-end. My background lets me switch comfortably between frontend, backend, APIs, databases, and model integrations without losing sight of the user experience.",
    },
    {
      question: "How can I contact you or view your resume?",
      answer:
        "You can reach me at dishadewangan0109@gmail.com or call +91-9131752343. My resume is downloadable directly from this portfolio — click 'View Resume' in the hero section. You can also connect on LinkedIn at linkedin.com/in/disha-dewangan.",
    },
  ];

  return (
    <section id="faq" ref={faqRef} className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-12 lg:gap-20 items-start">
          {/* Left — sticky intro + CTA */}
          <div className={`lg:sticky lg:top-28 ${faqVisible ? "scroll-animate" : "opacity-0"}`}>
            <span className="eyebrow">Questions & Answers</span>
            <h2 className="display-heading text-4xl md:text-5xl font-bold mt-5 sm:whitespace-nowrap tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="section-rule mt-8 mb-8 max-w-xs" />
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              Everything you might want to know — and if something isn't covered here, a quick email is the
              fastest way to reach me.
            </p>
            <a href="mailto:dishadewangan0109@gmail.com" target="_blank" rel="noopener noreferrer">
              <Button className="mt-6 rounded-full gap-2 px-6 py-5 text-sm font-medium">
                Ask me directly
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </a>
          </div>

          {/* Right — accordion */}
          <div className="w-full mt-4 lg:mt-0">
            <Accordion type="single" collapsible className="space-y-0">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className={`group border-0 bg-transparent ${
                    faqVisible ? `scroll-animate scroll-animate-delay-${Math.min((index % 4) + 1, 4)}` : "opacity-0"
                  }`}
                >
                  <AccordionTrigger className="text-base md:text-lg font-semibold hover:no-underline py-6 px-0 text-left leading-snug transition-colors duration-200 bg-transparent border-0">
                    <span className="flex items-start gap-4 w-full pr-4">
                      <span className="text-muted-foreground/70 font-normal text-sm min-w-[2rem] tabular-nums mt-0.5">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="group-hover:text-foreground transition-colors duration-200">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 pl-[3.5rem] text-base leading-relaxed border-0 bg-transparent">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
