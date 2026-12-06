"use client";

import React from "react";
import { Sprout, Video, ShoppingBag, Cpu, Network, Server, ArrowRight } from "lucide-react";

interface ProjectPreviewGraphicProps {
  projectId: string;
  title: string;
}

export function ProjectPreviewGraphic({ projectId, title }: ProjectPreviewGraphicProps) {
  if (projectId === "proj-1") {
    // AI-Powered Crop Yield Prediction & Optimization Platform
    return (
      <div className="relative w-full h-40 sm:h-44 rounded-xl overflow-hidden bg-gradient-to-br from-accent/15 via-surface-subtle to-surface border border-surface-border/70 p-4 flex flex-col justify-between group-hover:border-accent/40 transition-colors">
        {/* Subtle mesh background grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 70% 20%, rgb(var(--color-accent) / 0.15), transparent 60%)",
          }}
        />

        <div className="flex items-center justify-between z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent/15 border border-accent/25 text-accent text-[11px] font-mono">
            <Sprout className="w-3.5 h-3.5" />
            <span>AgriTech • ML Model</span>
          </div>
          <span className="text-[10px] font-mono text-muted bg-surface/80 px-2 py-0.5 rounded border border-surface-border">
            Next.js + Python ML
          </span>
        </div>

        {/* Abstract Architectural Diagram Mock */}
        <div className="z-10 bg-surface/80 backdrop-blur-sm rounded-lg p-3 border border-surface-border/80 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-foreground/85 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-accent" />
              Yield Inference Pipeline
            </span>
            <span className="text-accent text-[10px] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Active Service
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[9px] text-muted">
            <div className="bg-surface-subtle/90 py-1 rounded border border-surface-border/60">
              Crop Inputs
            </div>
            <div className="bg-surface-subtle/90 py-1 rounded border border-surface-border/60">
              Analysis ML
            </div>
            <div className="bg-accent/10 text-accent py-1 rounded border border-accent/20">
              Advisory
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "proj-2") {
    // PeerConnect: Video Conferencing App
    return (
      <div className="relative w-full h-40 sm:h-44 rounded-xl overflow-hidden bg-gradient-to-br from-secondary/15 via-surface-subtle to-surface border border-surface-border/70 p-4 flex flex-col justify-between group-hover:border-secondary/40 transition-colors">
        {/* Subtle mesh background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgb(var(--color-secondary) / 0.12), transparent 60%)",
          }}
        />

        <div className="flex items-center justify-between z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/15 border border-secondary/25 text-secondary text-[11px] font-mono">
            <Video className="w-3.5 h-3.5" />
            <span>P2P WebRTC Streaming</span>
          </div>
          <span className="text-[10px] font-mono text-muted bg-surface/80 px-2 py-0.5 rounded border border-surface-border">
            Socket.IO Signal
          </span>
        </div>

        {/* Video stream tiles mockup */}
        <div className="z-10 grid grid-cols-2 gap-2">
          <div className="bg-surface/90 backdrop-blur-sm rounded-lg p-2.5 border border-surface-border/80 flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
              <Network className="w-3 h-3" />
            </div>
            <div className="truncate">
              <div className="text-[10px] font-mono text-foreground/90">Local Stream</div>
              <div className="text-[9px] font-mono text-accent flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-accent" />
                Live HTTPS
              </div>
            </div>
          </div>

          <div className="bg-surface/90 backdrop-blur-sm rounded-lg p-2.5 border border-surface-border/80 flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
              <Video className="w-3 h-3" />
            </div>
            <div className="truncate">
              <div className="text-[10px] font-mono text-foreground/90">Peer Mesh</div>
              <div className="text-[9px] font-mono text-secondary">Low-latency</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // proj-3: Ecommerce App
  return (
    <div className="relative w-full h-40 sm:h-44 rounded-xl overflow-hidden bg-gradient-to-br from-accent/15 via-surface-subtle to-surface border border-surface-border/70 p-4 flex flex-col justify-between group-hover:border-accent/40 transition-colors">
      {/* Subtle mesh background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 70%, rgb(var(--color-accent) / 0.12), transparent 60%)",
        }}
      />

      <div className="flex items-center justify-between z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent/15 border border-accent/25 text-accent text-[11px] font-mono">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Full Stack Commerce</span>
        </div>
        <span className="text-[10px] font-mono text-muted bg-surface/80 px-2 py-0.5 rounded border border-surface-border">
          Dockerized Containers
        </span>
      </div>

      {/* Backend & Microservices architecture mock */}
      <div className="z-10 bg-surface/80 backdrop-blur-sm rounded-lg p-3 border border-surface-border/80 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-foreground/85 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-accent" />
            Spring Boot Microservices
          </span>
          <span className="text-[10px] text-muted font-mono">REST Auth & Orders</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-mono text-muted">
          <span className="px-2 py-0.5 rounded bg-surface-subtle border border-surface-border text-foreground/85">
            React Frontend
          </span>
          <ArrowRight className="w-3 h-3 text-accent shrink-0" />
          <span className="px-2 py-0.5 rounded bg-surface-subtle border border-surface-border text-foreground/85">
            RESTful APIs
          </span>
          <ArrowRight className="w-3 h-3 text-accent shrink-0" />
          <span className="px-2 py-0.5 rounded bg-accent/10 border border-accent/20 text-accent">
            Docker
          </span>
        </div>
      </div>
    </div>
  );
}
