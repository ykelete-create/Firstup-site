import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  GraduationCap,
  Megaphone,
  CalendarDays,
  Mail,
  Linkedin,
  MapPin,
  Sparkles,
  CheckCircle,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// ---------- Config ----------
const CLUB_NAME = "FirstUp";
const TAGLINE = "Career network for first‑generation Niners";
const CONTACT_EMAIL = "ykelete@charlotte.edu";
const LINKEDIN_URL = "https://www.linkedin.com/in/yoelkelete/";
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/10MdxFAGcIXoe4QNAX5RvkwBFvmjBUhf4DVxu_AEUsA8/viewform";
const MEETING_LOCATION = "Atkins Library, Room 248";
const LOGO_URL = "/c42f9825-0ab5-451b-8c83-542701efbd81.png"; // uploaded file

const BRAND = {
  primary: "emerald",
  accent: "amber",
};

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/10MdxFAGcIXoe4QNAX5RvkwBFvmjBUhf4DVxu_AEUsA8/edit";

const programs = [
  { icon: <Briefcase className="size-6" />, title: "Internship Connect", blurb: "Curated internship leads, recruiter intros, and application sprints tailored for first‑gen students." },
  { icon: <Megaphone className="size-6" />, title: "Lunch & Learn Series", blurb: "Monthly sessions with executives on résumés, LinkedIn, and breaking into business roles." },
  { icon: <Users className="size-6" />, title: "Mentorship Pods", blurb: "Small peer + alumni groups for accountability, feedback, and warm introductions." },
  { icon: <GraduationCap className="size-6" />, title: "Skill Builders", blurb: "Workshops on interviewing, Excel, and executive presence to level up fast." },
];

const eventsSeed = [
  { date: "2025-09-05", title: "Kickoff + Interest Meeting", desc: "Meet the team, hear our plan, and join a mentorship pod.", type: "Meeting" },
  { date: "2025-09-18", title: "Lunch & Learn: Breaking Into Internships", desc: "Panel with business executives and first‑gen alumni.", type: "Lunch & Learn" },
  { date: "2025-10-02", title: "Recruiter AMA + Résumé Sprint", desc: "Live feedback with recruiters; submit your résumé in advance.", type: "Workshop" },
];

const faqs = [
  { q: "Who can join?", a: "All UNC Charlotte students are welcome — we center first‑generation students and allies are encouraged." },
  { q: "What does a typical month look like?", a: "One Lunch & Learn, one skills workshop, and optional mentorship pod meetups." },
  { q: "Is there a membership fee?", a: "No. Most programming is free; special events may be sponsored." },
  { q: "How do I get matched with a mentor?", a: "Complete the interest form and we’ll place you in a pod based on goals and industry interests." },
];

function niceDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  } catch {
    return iso;
  }
}

function Hero() {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-b from-${BRAND.primary}-50 to-white`}>
      <Section id="home" className="py-16 sm:py-24">
        <div className="flex flex-col items-center text-center gap-6">
          <Badge className={`bg-${BRAND.primary}-100 text-${BRAND.primary}-900`}>First‑Generation Career Network</Badge>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl sm:text-5xl font-black tracking-tight flex items-center gap-3">
            {LOGO_URL && (<img src={LOGO_URL} alt="logo" className="h-12 w-auto" />)}
            <span>{CLUB_NAME}</span>
          </motion.h1>
          <p className="max-w-2xl text-muted-foreground text-lg">
            {TAGLINE}. We connect first‑gen students to internships, mentors, and executives through lunch‑and‑learns, panels, and skills workshops.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a href="#join"><Button size="lg" className="rounded-2xl">Join the Interest List <ChevronRight className="ml-2 size-4" /></Button></a>
            <a href="#events"><Button size="lg" variant="outline" className="rounded-2xl">See Upcoming Events</Button></a>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
            <span className="inline-flex items-center gap-1"><CalendarDays className="size-4"/> Monthly programming</span>
            <span className="inline-flex items-center gap-1"><MapPin className="size-4"/> {MEETING_LOCATION}</span>
          </div>
        </div>
      </Section>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=FirstUp Inquiry&body=Name:%20${form.name}%0AEmail:%20${form.email}%0A%0A${form.message}`;
    setSubmitted(true);
  };

  return (
    <Section id="contact" className="py-16 sm:py-24">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Contact Us</h2>
      <Card className="rounded-2xl max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Questions or Applications</CardTitle>
          <CardDescription>Send us a note directly to our inbox or use the Google Form.</CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className={`p-4 rounded-xl border bg-${BRAND.primary}-50 text-${BRAND.primary}-900`}>Thanks! Your email client should have opened — if not, please email us directly at {CONTACT_EMAIL}.</div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <Input required name="name" placeholder="Your Name" value={form.name} onChange={onChange}/>
              <Input required type="email" name="email" placeholder="Your Email" value={form.email} onChange={onChange}/>
              <Textarea required name="message" placeholder="Your message or application request" value={form.message} onChange={onChange}/>
              <div className="flex gap-3">
                <Button type="submit" className="rounded-xl">Send</Button>
                <a href={GOOGLE_FORM_URL} target="_blank" rel="noreferrer" className="inline-flex">
                  <Button type="button" variant="outline" className="rounded-xl">Google Form</Button>
                </a>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </Section>
  );
}

function Section({ id, children, className = "" }) {
  return <section id={id} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>;
}

export default function FirstUpSite() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      {/* other sections here (About, Programs, Events, FAQ, Join) */}
      <ContactForm />
    </div>
  );
}
