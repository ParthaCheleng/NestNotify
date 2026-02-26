"use client";

import { usePlatformStore } from "@/lib/store";
import { Zap, Briefcase, FileText, TrendingUp, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
    const { state } = usePlatformStore();

    // Derived metrics
    const activeApps = state.jobs.filter(j => j.status !== 'Saved' && j.status !== 'Rejected');
    const interviews = state.jobs.filter(j => j.status === 'Interview Scheduled' || j.status === 'Interview Completed');
    const offers = state.jobs.filter(j => j.status === 'Offer');

    // Next Action Logic
    let nextAction = { text: "Simulate generating your 9AM Daily Email Digest.", link: "/digest", action: "Run Digest Engine" };
    if (state.resumeData.atsScore < 70) {
        nextAction = { text: "Your resume score is low. Improve it to increase match rates.", link: "/resume", action: "Optimize Resume" };
    } else if (state.jobs.filter(j => j.status === 'Saved').length > 0 && Object.keys(state.jdAnalyses).length === 0) {
        nextAction = { text: "You have saved jobs. Analyze their descriptions to map skills.", link: "/analyze", action: "Analyze JD" };
    } else if (activeApps.length === 0) {
        nextAction = { text: "You have an optimized profile. Start applying to jobs.", link: "/jobs", action: "Apply Now" };
    }

    // Missing Skills Logic (across all analyzed JDs)
    const allRequiredSkills = new Set(Object.values(state.jdAnalyses).flatMap(a => a.extractedSkills));
    const missingSkills = Array.from(allRequiredSkills).filter(s => !state.resumeData.skills.includes(s));

    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Central Dashboard</h1>
                    <p className="text-gray-400">Your unified pipeline and readiness overview.</p>
                </div>

                {/* Next Action Recommendation */}
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl flex items-center gap-4 max-w-md">
                    <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400">
                        <Zap className="w-5 h-5" fill="currentColor" />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-gray-400">RECOMMENDED ACTION</p>
                        <p className="text-sm font-medium text-white">{nextAction.text}</p>
                    </div>
                    <Link href={nextAction.link} className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-2 rounded-lg hover:bg-emerald-500/20 transition-colors whitespace-nowrap">
                        {nextAction.action}
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Central Readiness Score */}
                <div className="col-span-1 md:col-span-2 bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group h-48">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] pointer-events-none group-hover:bg-emerald-500/20 transition-all" />
                    <div>
                        <h2 className="text-gray-400 font-medium text-sm mb-1 flex items-center gap-2">
                            <Zap className="w-4 h-4 text-emerald-400" /> Platform Readiness Score
                        </h2>
                        <p className="text-xs text-gray-500 w-3/4">Aggregated score based on resume ATS, job matches, and application momentum.</p>
                    </div>

                    <div className="flex items-end gap-4 mt-4">
                        <div className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-cyan-500">
                            {state.readinessScore}
                        </div>
                        <div className="pb-2 text-gray-400 font-medium">/ 100</div>
                    </div>
                </div>

                {/* Resume ATS Score */}
                <div className="col-span-1 bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group h-48">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] pointer-events-none group-hover:bg-purple-500/20 transition-all" />
                    <div>
                        <h2 className="text-gray-400 font-medium text-sm flex items-center gap-2">
                            <FileText className="w-4 h-4 text-purple-400" /> Resume ATS Score
                        </h2>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="text-4xl font-black text-white">{state.resumeData.atsScore}</div>
                        <div className="w-full bg-[#1a1a1a] h-2 rounded-full overflow-hidden">
                            <div
                                className={cn("h-full rounded-full transition-all duration-1000", state.resumeData.atsScore >= 70 ? "bg-emerald-500" : state.resumeData.atsScore >= 40 ? "bg-yellow-500" : "bg-red-500")}
                                style={{ width: `${state.resumeData.atsScore}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Application Momentum */}
                <div className="col-span-1 bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group h-48">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] pointer-events-none group-hover:bg-blue-500/20 transition-all" />
                    <div>
                        <h2 className="text-gray-400 font-medium text-sm flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-blue-400" /> Pipeline Status
                        </h2>
                    </div>
                    <div className="flex justify-between items-end">
                        <div className="flex flex-col text-center">
                            <span className="text-2xl font-bold text-white">{activeApps.length}</span>
                            <span className="text-xs text-gray-500">Active</span>
                        </div>
                        <div className="text-gray-600 font-light text-2xl mb-1">/</div>
                        <div className="flex flex-col text-center">
                            <span className="text-2xl font-bold text-white">{interviews.length}</span>
                            <span className="text-xs text-gray-500">Invites</span>
                        </div>
                        <div className="text-gray-600 font-light text-2xl mb-1">/</div>
                        <div className="flex flex-col text-center">
                            <span className="text-2xl font-bold text-emerald-400">{offers.length}</span>
                            <span className="text-xs text-gray-500 text-emerald-500/70">Offers</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Daily Job Matches (Top 5) */}
                <div className="col-span-1 md:col-span-2 bg-[#0a0a0a] border border-[#222] rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-white font-bold text-lg flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-emerald-400" /> Latest Saved Matches
                        </h2>
                        <Link href="/saved" className="text-sm text-gray-400 hover:text-white flex items-center">
                            View All <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        {state.jobs.length > 0 ? (
                            state.jobs.slice(0, 5).map(job => (
                                <div key={job.id} className="p-4 rounded-xl border border-[#222] bg-[#111] hover:border-[#333] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                                    <div className="flex flex-col">
                                        <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">{job.title}</h3>
                                        <p className="text-sm text-gray-400">{job.company} • {job.location}</p>
                                    </div>
                                    <div className="flex items-center gap-4 hidden md:flex">
                                        <div className="flex flex-col items-end">
                                            <span className="text-xs text-gray-500">Match</span>
                                            <span className="font-bold text-emerald-400">{job.matchScore}%</span>
                                        </div>
                                        <div className={cn(
                                            "px-3 py-1 rounded-full text-xs font-medium border",
                                            job.status === 'Applied' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                                                job.status.includes('Interview') ? "bg-purple-500/10 text-purple-400 border-purple-500/20" :
                                                    job.status === 'Offer' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                        "bg-[#222] text-gray-300 border-[#333]"
                                        )}>
                                            {job.status}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-gray-500 text-sm border border-dashed border-[#333] rounded-xl">
                                No jobs saved yet. Start exploring to build your pipeline.
                            </div>
                        )}
                    </div>
                </div>

                {/* Weak Skill Alerts */}
                <div className="col-span-1 bg-[#0a0a0a] border border-[#222] rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <AlertCircle className="w-5 h-5 text-yellow-500" />
                        <h2 className="text-white font-bold text-lg">Skill Gap Alerts</h2>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">Required skills from your saved JDs that are missing on your resume.</p>

                    <div className="flex flex-wrap gap-2">
                        {missingSkills.length > 0 ? (
                            missingSkills.map(skill => (
                                <div key={skill} className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                                    {skill}
                                </div>
                            ))
                        ) : (
                            <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 w-full">
                                <CheckCircle2 className="w-4 h-4" /> All JD skills are covered.
                            </div>
                        )}

                        {Object.keys(state.jdAnalyses).length === 0 && missingSkills.length === 0 && (
                            <div className="text-center py-6 text-gray-500 text-sm w-full">
                                Analyze a JD to map your skills.
                            </div>
                        )}
                    </div>

                    {missingSkills.length > 0 && (
                        <div className="mt-6">
                            <Link href="/resume" className="w-full text-center block text-sm font-medium text-black bg-white hover:bg-gray-200 py-2.5 rounded-lg transition-colors">
                                Update Resume
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
