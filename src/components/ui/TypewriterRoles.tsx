"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface TypewriterRolesProps {
  roles: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
  textClassName?: string;
}

export function TypewriterRoles({
  roles,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2200,
  className = "",
  textClassName = "",
}: TypewriterRolesProps) {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      // If user prefers reduced motion, just show the role directly and cycle gently
      const interval = setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 3000);
      return () => clearInterval(interval);
    }

    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing word, wait before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        }, deletingSpeed);
      } else {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles, typingSpeed, deletingSpeed, pauseDuration, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <span className={textClassName || className}>
        {roles[roleIndex]}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className={textClassName}>{displayedText}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        className="inline-block w-[3px] h-[1.15em] bg-accent ml-1.5 rounded-sm align-middle"
        style={{ boxShadow: "0 0 8px rgb(var(--color-accent) / 0.7)" }}
        aria-hidden="true"
      />
    </span>
  );
}
