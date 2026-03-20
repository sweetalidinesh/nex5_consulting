"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowRight, CheckCircle2, Brain, Database, Bot, GraduationCap, Mail, Phone, MapPin, Sparkles, ShieldCheck, Workflow, BookOpen, Briefcase, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const SITE = {
  name: "Nex5 Consulting",
  domain: "https://www.nex5consulting.com",
  email: "dinesh_ca@yahoo.com",
  phone: "+91 98840 26468",
  tagline: "AI. Data. Intelligent Automation.",
  description:
    "Nex5 Consulting helps enterprises unlock business value using Generative AI, Agentic AI, modern data platforms, and intelligent automation.",
  keywords:
    "AI consulting India, Generative AI consulting, Agentic AI development, RAG architecture, enterprise chatbot development, Azure AI consulting, data engineering services, AI strategy advisory, AI implementation services, Nex5 Consulting",
};

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "services", label: "AI Services" },
  { id: "case-studies", label: "Case Studies" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const SERVICES = [
  {
    title: "AI Strategy & Advisory",
    icon: Brain,
    description: "Define a clear AI roadmap aligned to business goals and measurable outcomes.",
    items: [
      "AI Readiness Assessment",
      "Enterprise AI Strategy Roadmap",
      "AI Governance & Responsible AI Framework",
      "AI Use Case Discovery Workshops",
      "AI ROI Assessment",
    ],
  },
  {
    title: "Generative AI Consulting",
    icon: Sparkles,
    description: "Design and implement enterprise-grade Generative AI solutions that create real business value.",
    items: [
      "RAG Architecture Design",
      "Enterprise Chatbot Development",
      "AI Knowledge Base Assistants",
      "Document Intelligence Systems",
      "AI Agents for Business Automation",
    ],
  },
  {
    title: "Data Engineering Services",
    icon: Database,
    description: "Build the data foundation required for scalable analytics, AI, and automation.",
    items: [
      "Data Warehouse Architecture (Snowflake / Azure)",
      "ETL Pipeline Development",
      "Data Lake Implementation",
      "Data Quality Framework",
      "Data Platform Modernization",
    ],
  },
  {
    title: "AI Implementation Services",
    icon: Bot,
    description: "Turn strategy into deployed business solutions with practical AI implementation.",
    items: [
      "AI-powered Customer Support Bot",
      "AI Sales Copilot",
      "AI Document Processing Automation",
      "AI Recommendation Engine",
      "Predictive Analytics Models",
    ],
  },
  {
    title: "Training & Workshops",
    icon: GraduationCap,
    description: "Enable teams to adopt AI effectively with role-based education and hands-on training.",
    items: [
      "Generative AI for Executives",
      "AI for Business Teams",
      "Prompt Engineering Training",
      "AI Developer Bootcamp",
      "AI Strategy Workshops",
    ],
  },
  {
    title: "Agentic AI System Development",
    icon: Workflow,
    description: "Build intelligent AI agents that automate end-to-end workflows across enterprise systems.",
    items: [
      "Multi-agent system design",
      "Workflow automation using AI agents",
      "RAG + Agent integration",
      "API & enterprise system integration",
      "Autonomous business process automation",
    ],
    featured: true,
  },
];

const CASE_STUDIES = [
  {
    title: "AI Knowledge Assistant for Enterprise Documents",
    problem: "Employees spent hours searching across internal documents and knowledge repositories.",
    solution: "Designed a RAG-based AI assistant integrated with enterprise data for faster, trusted answers.",
    outcomes: ["40% reduction in search time", "Faster decision-making", "Improved workforce productivity"],
  },
  {
    title: "AI-Powered Document Processing Automation",
    problem: "Manual document processing created delays, inconsistency, and operational overhead.",
    solution: "Implemented an AI document intelligence workflow using NLP, extraction, and automation.",
    outcomes: ["60% reduction in manual effort", "Improved processing accuracy", "Faster turnaround time"],
  },
  {
    title: "Agentic AI Workflow Automation",
    problem: "Repetitive reporting and data analysis tasks were consuming valuable team bandwidth.",
    solution: "Built a multi-agent AI workflow to automate report preparation, validation, and delivery.",
    outcomes: ["Automated end-to-end reporting", "Reduced operational workload", "Scalable AI-driven process"],
  },
];

const BLOG_TOPICS = [
  "What Is Generative AI for Enterprises? A Practical Guide (Not Just Hype)",
  "High-Impact AI Use Cases Every Business Should Implement in 2026",
  "RAG vs Fine-Tuning vs AI Agents: What Should Your Business Choose?",
  "How AI Knowledge Assistants Can Save 40% Employee Time",
  "What Are Agentic AI Systems? The Future of Enterprise Automation",
  "From Data Chaos to AI Value: Building a Modern Data + AI Stack",
  "Top 5 Mistakes Companies Make When Implementing AI (And How to Avoid Them)",
  "AI in Manufacturing: Real Use Cases and ROI",
  "AI in FinTech: Real Use Cases and ROI",
  "How to Start Your AI Transformation Journey: A Practical Roadmap",
];

const SEO_PAGES = [
  {
    page: "Home",
    path: "/",
    title: "Nex5 Consulting | AI, Generative AI, Agentic AI & Data Engineering",
    description:
      "Nex5 Consulting helps enterprises adopt AI with strategy, Generative AI solutions, Agentic AI systems, data engineering, and intelligent automation services.",
    keywords:
      "Nex5 Consulting, AI consulting India, Generative AI consultant, Agentic AI company, enterprise AI solutions, AI strategy advisory, data engineering consultancy",
  },
  {
    page: "AI Services",
    path: "/services",
    title: "AI Services | AI Strategy, RAG, Agentic AI, Data Engineering",
    description:
      "Explore AI strategy, Generative AI consulting, RAG architecture, enterprise chatbots, Agentic AI development, data engineering, and AI implementation services.",
    keywords:
      "AI services India, RAG architecture design, enterprise chatbot development, Agentic AI development, Azure AI consulting, AI training workshops, ETL services",
  },
  {
    page: "Case Studies",
    path: "/case-studies",
    title: "Case Studies | AI Knowledge Assistants, Automation & Agentic AI",
    description:
      "See how Nex5 Consulting delivers enterprise AI value through knowledge assistants, document intelligence, workflow automation, and Agentic AI systems.",
    keywords:
      "AI case studies, enterprise AI implementation, AI automation case study, document intelligence solutions, knowledge assistant case study, agentic AI example",
  },
  {
    page: "Blog",
    path: "/blog",
    title: "AI Blog | Generative AI, RAG, Agentic AI & Enterprise Automation",
    description:
      "Read insights on Generative AI, RAG, Agentic AI, enterprise automation, modern data platforms, and practical AI transformation strategies.",
    keywords:
      "AI blog India, Generative AI blog, RAG blog, Agentic AI articles, enterprise AI insights, AI transformation roadmap, AI use cases blog",
  },
  {
    page: "Contact",
    path: "/contact",
    title: "Contact Nex5 Consulting | Talk to an AI Consultant",
    description:
      "Contact Nex5 Consulting for AI strategy, Generative AI, Agentic AI, data engineering, enterprise automation, and AI workshops.",
    keywords:
      "contact AI consultant India, Nex5 Consulting contact, AI strategy consultation, enterprise AI consulting contact, book AI discovery call",
  },
];

function setMetaTag(name, content, attribute = "name") {
  let tag = document.head.querySelector(`meta[${attribute}='${name}']`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function useSEO({ title, description, keywords }) {
  useEffect(() => {
    document.title = title;
    setMetaTag("description", description);
    setMetaTag("keywords", keywords);
    setMetaTag("robots", "index, follow");
    setMetaTag("og:title", title, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:type", "website", "property");
    setMetaTag("og:site_name", SITE.name, "property");
    setMetaTag("twitter:card", "summary_large_image", "name");
    setMetaTag("twitter:title", title, "name");
    setMetaTag("twitter:description", description, "name");
    let canonical = document.head.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SITE.domain);
  }, [title, description, keywords]);
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
    </div>
  );
}

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <span className="text-sm font-bold">N5</span>
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-slate-900">Nex5 Consulting</p>
            <p className="text-xs text-slate-500">AI • Data • Intelligent Automation</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
              {item.label}
            </a>
          ))}
          <Button asChild className="rounded-2xl px-5">
            <a href="#contact">Book a Discovery Call</a>
          </Button>
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <Button asChild className="mt-2 rounded-2xl">
              <a href="#contact" onClick={() => setOpen(false)}>
                Book a Discovery Call
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.18),_transparent_30%),radial-gradient(circle_at_top_left,_rgba(99,102,241,0.12),_transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge className="rounded-full bg-sky-100 px-4 py-1 text-sky-700 hover:bg-sky-100">Enterprise AI Consulting</Badge>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Build intelligent enterprises with <span className="text-sky-600">AI, data, and automation</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Nex5 Consulting helps organizations move from AI exploration to measurable business outcomes through strategy,
            Generative AI, Agentic AI systems, and modern data engineering.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-2xl px-6 text-base">
              <a href="#contact">
                Book a Free AI Discovery Call <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-2xl px-6 text-base">
              <a href="#services">Explore Services</a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Core Focus", value: "Generative AI & Agentic AI" },
              { label: "Delivery", value: "Strategy to Implementation" },
              { label: "Platforms", value: "Azure, Snowflake, Modern Data Stack" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/60">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { icon: Brain, title: "AI Strategy", text: "Roadmaps, readiness, governance, ROI" },
                { icon: Sparkles, title: "Generative AI", text: "RAG, copilots, chatbots, assistants" },
                { icon: Workflow, title: "Agentic AI", text: "Autonomous workflows and multi-agent systems" },
                { icon: Database, title: "Data Engineering", text: "Warehouses, pipelines, quality, modernization" },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <item.icon className="h-8 w-8 text-sky-600" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="AI Services"
        title="Advisory, implementation, and enterprise-grade AI delivery"
        description="From AI strategy to production-ready systems, Nex5 Consulting helps organizations design, build, and scale practical AI solutions."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {SERVICES.map((service) => (
          <Card key={service.title} className={`rounded-[1.5rem] border-slate-200 shadow-sm ${service.featured ? "ring-2 ring-sky-500" : ""}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50">
                  <service.icon className="h-6 w-6 text-sky-600" />
                </div>
                {service.featured && <Badge className="rounded-full">Featured</Badge>}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
              <ul className="mt-5 space-y-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section id="case-studies" className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Case Studies"
          title="Real business outcomes delivered with AI"
          description="Illustrative case studies that show how Nex5 Consulting approaches enterprise AI implementation and measurable value creation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((study, index) => (
            <Card key={study.title} className="rounded-[1.5rem] border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <div className="inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                  Case Study {index + 1}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{study.title}</h3>
                <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
                  <p><span className="font-semibold text-slate-900">Problem:</span> {study.problem}</p>
                  <p><span className="font-semibold text-slate-900">Solution:</span> {study.solution}</p>
                </div>
                <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">Outcomes</p>
                  <ul className="mt-3 space-y-2">
                    {study.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-3 text-sm text-slate-700">
                        <BarChart3 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section id="blog" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Blog"
        title="Thought leadership that supports sales conversations"
        description="Use content to educate decision-makers, demonstrate technical depth, and build authority in enterprise AI, RAG, Agentic AI, and modern data platforms."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {BLOG_TOPICS.map((topic, index) => (
          <Card key={topic} className="rounded-[1.5rem] border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-sky-700">
                <BookOpen className="h-4 w-4" /> Article {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-7 text-slate-900">{topic}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Designed to attract enterprise buyers looking for practical AI strategy, implementation guidance, and measurable ROI.
              </p>
              <a href="#contact" className="mt-5 inline-flex items-center text-sm font-semibold text-slate-900">
                Turn this into a lead magnet <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Contact</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Start your AI transformation journey</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Looking to explore AI strategy, Generative AI, Agentic AI systems, data modernization, or intelligent automation?
            Let’s talk about your goals and identify the right next step.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-slate-200">
              <Mail className="h-5 w-5 text-sky-300" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            </div>
            <div className="flex items-center gap-3 text-slate-200">
              <Phone className="h-5 w-5 text-sky-300" />
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="hover:text-white">{SITE.phone}</a>
            </div>
            <div className="flex items-center gap-3 text-slate-200">
              <Briefcase className="h-5 w-5 text-sky-300" />
              <span>AI Strategy • Generative AI • Agentic AI • Data Engineering</span>
            </div>
            <div className="flex items-center gap-3 text-slate-200">
              <MapPin className="h-5 w-5 text-sky-300" />
              <span>Serving clients across India and global markets</span>
            </div>
          </div>
        </div>

        <Card className="rounded-[1.75rem] border-slate-800 bg-white text-slate-900 shadow-2xl shadow-black/20">
          <CardContent className="p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">Book a Free Consultation</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Use this form design as the front-end for your contact workflow. Connect it to Formspree, Resend, EmailJS, HubSpot, or your backend API.
            </p>
            <form className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input placeholder="Your name" className="h-12 rounded-xl" />
                <Input type="email" placeholder="Work email" className="h-12 rounded-xl" />
              </div>
              <Input placeholder="Company name" className="h-12 rounded-xl" />
              <Textarea placeholder="Tell us about your AI initiative" className="min-h-[140px] rounded-xl" />
              <Button type="button" className="h-12 w-full rounded-xl text-base">
                Submit Inquiry
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-semibold text-slate-900">Nex5 Consulting</p>
          <p className="mt-1">AI. Data. Intelligent Automation.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="hover:text-slate-900">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function SeoReferencePanel() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="SEO"
        title="Recommended page-level meta titles and keywords"
        description="These tags are included as structured references so you can reuse them when you split this single-page design into individual routes or pages."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {SEO_PAGES.map((page) => (
          <Card key={page.page} className="rounded-[1.5rem] border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-slate-900">{page.page}</h3>
                <Badge variant="outline" className="rounded-full">{page.path}</Badge>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-700">
                <div>
                  <p className="font-semibold text-slate-900">Meta Title</p>
                  <p>{page.title}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Meta Description</p>
                  <p>{page.description}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Keywords</p>
                  <p>{page.keywords}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default function Nex5ConsultingWebsite() {
  const seo = useMemo(
    () => ({
      title: "Nex5 Consulting | AI, Generative AI, Agentic AI & Data Engineering",
      description: SITE.description,
      keywords: SITE.keywords,
    }),
    []
  );

  useSEO(seo);

  useEffect(() => {
    const ldJson = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: SITE.name,
      description: SITE.description,
      email: SITE.email,
      telephone: SITE.phone,
      url: SITE.domain,
      areaServed: "India",
      serviceType: [
        "AI Strategy & Advisory",
        "Generative AI Consulting",
        "Agentic AI System Development",
        "Data Engineering Services",
        "AI Implementation Services",
        "Training & Workshops",
      ],
    };

    let script = document.getElementById("ld-json-nex5");
    if (!script) {
      script = document.createElement("script");
      script.id = "ld-json-nex5";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ldJson);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <NavBar />
      <Hero />
      <Services />
      <CaseStudies />
      <Blog />
      <SeoReferencePanel />
      <Contact />
      <Footer />
    </div>
  );
}
