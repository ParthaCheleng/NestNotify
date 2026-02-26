"use client";

import { usePlatformStore, JobStatus } from "@/lib/store";
import { Layers, Building2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES: { label: JobStatus; color: string; border: string; bg: string }[] = [
    { label: 'Saved', color: 'text-gray-400', border: 'border-gray-500/30', bg: 'bg-gray-500/5' },
    { label: 'Applied', color: 'text-blue-400', border: 'border-blue-500/30', bg: 'bg-blue-500/5' },
    { label: 'Interview Scheduled', color: 'text-purple-400', border: 'border-purple-500/30', bg: 'bg-purple-500/5' },
    { label: 'Interview Completed', color: 'text-indigo-400', border: 'border-indigo-500/30', bg: 'bg-indigo-500/5' },
    { label: 'Offer', color: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/5' },
    { label: 'Rejected', color: 'text-red-400', border: 'border-red-500/30', bg: 'bg-red-500/5' },
];

export default function ApplicationsPage() {
    const { state, updateJobStatus } = usePlatformStore();

    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20 h-full flex-1 min-h-[calc(100vh-2rem)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Application Pipeline</h1>
                    <p className="text-gray-400">Track your momentum across all active applications.</p>
                </div>
                <div className="flex items-center gap-2 bg-[#0a0a0a] border border-[#222] px-4 py-2 rounded-xl">
                    <Layers className="w-5 h-5 text-gray-400" />
                    <span className="text-white font-bold">{state.jobs.length}</span>
                    <span className="text-gray-500 text-sm">Total Tracked</span>
                </div>
            </div>

            {/* Pipeline Kanban View */}
            <div className="flex flex-1 gap-6 overflow-x-auto hidden-scrollbar pb-8">
                {STAGES.map(stage => {
                    const columnJobs = state.jobs.filter(j => j.status === stage.label);

                    return (
                        <div key={stage.label} className={cn("min-w-[320px] w-[320px] rounded-2xl border flex flex-col max-h-full", stage.border, stage.bg)}>
                            <div className="p-4 border-b border-inherit flex items-center justify-between">
                                <h3 className={cn("font-bold text-sm uppercase tracking-wider", stage.color)}>{stage.label}</h3>
                                <span className="bg-[#111] text-white text-xs px-2 py-0.5 rounded-full border border-[#222]">
                                    {columnJobs.length}
                                </span>
                            </div>

                            <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-4">
                                {columnJobs.map(job => (
                                    <div key={job.id} className="bg-[#0a0a0a] border border-[#222] rounded-xl p-4 hover:border-[#444] transition-colors group cursor-grab active:cursor-grabbing">
                                        <h4 className="text-white font-semibold mb-1 group-hover:text-emerald-400 transition-colors">{job.title}</h4>
                                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                                            <Building2 className="w-3 h-3" /> {job.company}
                                        </div>

                                        <div className="flex items-center justify-between mt-auto">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] uppercase text-gray-500 font-medium">Score</span>
                                                <span className="text-emerald-400 font-bold text-xs">{job.matchScore}%</span>
                                            </div>

                                            <select
                                                className="bg-[#111] border border-[#333] text-[10px] text-gray-300 rounded-md px-2 py-1 outline-none appearance-none cursor-pointer"
                                                value={job.status}
                                                onChange={(e) => updateJobStatus(job.id, e.target.value as JobStatus)}
                                            >
                                                {STAGES.map(s => (
                                                    <option key={s.label} value={s.label}>{s.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                ))}

                                {columnJobs.length === 0 && (
                                    <div className="h-24 border border-dashed border-[#333] rounded-xl flex items-center justify-center text-xs text-gray-500 text-center px-4">
                                        No applications in<br />this stage.
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
