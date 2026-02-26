"use client";

import { usePlatformStore, JobStatus } from "@/lib/store";
import { Briefcase, Building2, MapPin, ExternalLink, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SavedJobsPage() {
    const { state, updateJobStatus } = usePlatformStore();

    const handleStatusChange = (id: string, newStatus: JobStatus) => {
        updateJobStatus(id, newStatus);
    };

    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Pipeline</h1>
                    <p className="text-gray-400">Track and manage your saved opportunities.</p>
                </div>
                <div className="bg-[#222] text-sm text-white px-4 py-2 rounded-full font-medium">
                    {state.jobs.length} Saved Roles
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {state.jobs.map(job => (
                    <div key={job.id} className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#333] transition-colors relative overflow-hidden group">
                        {job.status === 'Offer' && (
                            <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500" />
                        )}
                        <div className="flex-1 flex flex-col gap-4 pl-2">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">{job.title}</h2>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                        <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {job.company}</span>
                                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                                    </div>
                                </div>
                                <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg text-emerald-400 font-bold text-sm flex flex-col items-center">
                                    <span>{job.matchScore || 50}%</span>
                                    <span className="text-[10px] uppercase font-medium">Match</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 flex-wrap mt-2">
                                <span className="text-xs text-gray-500 uppercase font-medium">Status:</span>
                                <select
                                    value={job.status}
                                    onChange={(e) => handleStatusChange(job.id, e.target.value as JobStatus)}
                                    className="bg-[#111] border border-[#333] text-sm text-white rounded-lg px-3 py-1.5 outline-none focus:border-emerald-500 transition-colors"
                                >
                                    <option value="Saved">Saved</option>
                                    <option value="Applied">Applied</option>
                                    <option value="Interview Scheduled">Interview Scheduled</option>
                                    <option value="Interview Completed">Interview Completed</option>
                                    <option value="Offer">Offer</option>
                                    <option value="Rejected">Rejected</option>
                                </select>

                                <span className="text-xs text-gray-600 ml-auto">
                                    Saved on {new Date(job.dateSaved).toLocaleDateString()}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 md:w-48 justify-end border-t md:border-t-0 md:border-l border-[#222] pt-4 md:pt-0 md:pl-6">
                            <button className="bg-[#111] hover:bg-[#1a1a1a] text-white border border-[#333] px-4 py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors w-full">
                                <ExternalLink className="w-4 h-4" /> View Post
                            </button>
                            {Object.keys(state.jdAnalyses).includes(job.id) ? (
                                <div className="text-center text-xs font-medium text-emerald-400 bg-emerald-500/10 py-2 rounded-xl border border-emerald-500/20">
                                    JD Analyzed ({state.jdAnalyses[job.id].alignmentScore}% Align)
                                </div>
                            ) : (
                                <button className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors w-full">
                                    Analyze JD
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {state.jobs.length === 0 && (
                    <div className="py-24 text-center flex flex-col items-center justify-center border border-[#222] rounded-3xl bg-[#0a0a0a]">
                        <Briefcase className="w-16 h-16 text-[#333] mb-6" />
                        <h3 className="text-2xl font-serif text-white mb-2 tracking-tight">Your pipeline is empty</h3>
                        <p className="text-gray-400 max-w-sm mb-8">
                            Start discovering and saving roles on the Jobs page to build your application pipeline.
                        </p>
                        <a href="/jobs" className="bg-emerald-500 hover:bg-emerald-600 text-black px-6 py-3 rounded-xl font-medium transition-colors">
                            Discover Roles
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
