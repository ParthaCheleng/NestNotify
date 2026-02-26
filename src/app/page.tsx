"use client";

import Link from "next/link";
import { Briefcase, FileSearch, FileText, Zap, ArrowRight } from "lucide-react";
import { TypingAnimation } from "@/components/ui/typing-animation";
import CardFlip from "@/components/ui/flip-card";

export default function Home() {
  return (
    <div className="flex-1 w-full bg-transparent flex items-center justify-center p-6 relative overflow-hidden hidden-scrollbar">

      <div className="max-w-6xl w-full z-10 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-6">
          <Zap className="text-emerald-400 w-12 h-12" fill="currentColor" />
          <TypingAnimation text="NestNotify" className="text-5xl md:text-6xl text-white m-0 leading-none pb-2" />
        </div>

        <p className="text-gray-400 text-lg md:text-xl text-center max-w-2xl mb-16">
          A full-stack placement operating system. Connect your jobs, analyze requirements, optimize your resume, and track applications in one unified pipeline.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full justify-items-center">
          {/* Card 1: Job Tracker */}
          <Link href="/jobs" className="block w-full max-w-[350px]">
            <CardFlip
              title="Job Notification Tracker"
              subtitle="Find and save right-fit opportunities."
              description="Track your jobs through the entire application lifecycle. Build momentum and manage your pipeline efficiently."
              features={["Save Opportunities", "Kanban Pipeline", "Status Updates", "Actionable Reminders"]}
              color="#10b981"
              icon={<Briefcase className="h-8 w-8 text-white" />}
            />
          </Link>

          {/* Card 2: Readiness Platform */}
          <Link href="/analyze" className="block w-full max-w-[350px]">
            <CardFlip
              title="Placement Readiness"
              subtitle="Analyze JD skills and identify gaps."
              description="Extract core skills from any JD and automatically map them against your current profile to find precise gaps."
              features={["Extract Core Skills", "Identify Gaps", "Match Resume", "Readiness Score"]}
              color="#3b82f6"
              icon={<FileSearch className="h-8 w-8 text-white" />}
            />
          </Link>

          {/* Card 3: AI Resume Builder */}
          <Link href="/resume" className="block w-full max-w-[350px]">
            <CardFlip
              title="AI Resume Builder"
              subtitle="Build ATS-friendly tailored resumes."
              description="Get real-time deterministic scores as you build your resume. Integrate missing skills instantly to pass the ATS."
              features={["Real-time Scoring", "Missing Skills", "Instant Updates", "Export PDF"]}
              color="#a855f7"
              icon={<FileText className="h-8 w-8 text-white" />}
            />
          </Link>
        </div>

        <div className="mt-16 text-center">
          <Link href="/dashboard" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] text-sm">
            Go to Central Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
