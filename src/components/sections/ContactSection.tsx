"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeChefIcon,
  HackerRankIcon,
} from "@/components/ui/Icons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import resumeData from "@/data/resume.json";

export function ContactSection() {
  const { contact } = resumeData;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || "Visitor"}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <AnimatedSection
      id="contact"
      badge="Let's Connect"
      title="Get In Touch"
      subtitle="Have an open role, project collaboration, or inquiry? Feel free to reach out directly."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          {/* Email Card */}
          <Card className="p-5 flex items-start gap-4 hover:border-surface-border-hover transition-colors" glow>
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-muted">
                Email
              </span>
              <p className="text-sm sm:text-base font-semibold text-foreground">
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-accent transition-colors break-all"
                >
                  {contact.email}
                </a>
              </p>
            </div>
          </Card>

          {/* Phone Card */}
          <Card className="p-5 flex items-start gap-4 hover:border-surface-border-hover transition-colors" glow>
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-muted">
                Phone
              </span>
              <p className="text-sm sm:text-base font-semibold text-foreground">
                <a
                  href={`tel:${contact.phone}`}
                  className="hover:text-accent transition-colors"
                >
                  {contact.phone}
                </a>
              </p>
            </div>
          </Card>

          {/* Location Card */}
          <Card className="p-5 flex items-start gap-4 hover:border-surface-border-hover transition-colors" glow>
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-muted">
                Location
              </span>
              <p className="text-sm sm:text-base font-semibold text-foreground">
                {contact.location}
              </p>
            </div>
          </Card>

          {/* Social Profiles Direct Links */}
          <div className="p-5 rounded-2xl bg-surface border border-surface-border space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-muted">
              Professional Profiles
            </span>
            <div className="flex flex-col gap-2 pt-1">
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4" />
                    <span className="text-sm font-medium">GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </a>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4 h-4" />
                    <span className="text-sm font-medium">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </a>
              )}
              {contact.leetcode && (
                <a
                  href={contact.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <LeetCodeIcon className="w-4 h-4 text-warning" />
                    <span className="text-sm font-medium">LeetCode</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </a>
              )}
              {contact.codechef && (
                <a
                  href={contact.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <CodeChefIcon className="w-4 h-4 text-warning/80" />
                    <span className="text-sm font-medium">CodeChef</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </a>
              )}
              {contact.hackerrank && (
                <a
                  href={contact.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground/85 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <HackerRankIcon className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium">HackerRank</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Mailto-powered Direct Form */}
        <div className="lg:col-span-7">
          <Card className="p-6 sm:p-8" glow>
            <h3 className="text-xl font-bold text-foreground mb-2">
              Send a Direct Message
            </h3>
            <p className="text-sm text-muted mb-6">
              Submitting opens your default email client with your message pre-filled directly to Yash.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground placeholder:text-muted/70 focus:outline-none focus:border-accent transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="e.g. alex@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground placeholder:text-muted/70 focus:outline-none focus:border-accent transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="e.g. Full Stack Developer Opportunity / Project Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground placeholder:text-muted/70 focus:outline-none focus:border-accent transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Share details about your project, timeline, or open role..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-subtle border border-surface-border text-foreground placeholder:text-muted/70 focus:outline-none focus:border-accent transition-colors text-sm resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                icon={<Send className="w-4 h-4" />}
                iconPosition="right"
              >
                Send Message via Mail
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </AnimatedSection>
  );
}
