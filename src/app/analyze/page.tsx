"use client";

import { usePlatformStore } from "@/lib/store";
import { FileSearch, CheckCircle2, AlertCircle, ArrowRight, Zap } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AnalyzePage() {
    const { state, analyzeJD } = usePlatformStore();
    const [selectedJobId, setSelectedJobId] = useState<string>("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = () => {
        if (!selectedJobId) return;

        setIsAnalyzing(true);
        // Simulate network delay for premium feel
        setTimeout(() => {
            // Dummy JD text - in reality this would be scraped or input by user
            analyzeJD(selectedJobId, "We are looking for a software engineer with React and Node.js experience...");
            setIsAnalyzing(false);
        }, 1500);
    };

    const selectedJobAnalysis = selectedJobId ? state.jdAnalyses[selectedJobId] : null;
    const selectedJob = state.jobs.find(j => j.id === selectedJobId);

    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">JD Analyzer & Skill Mapping</h1>
                    <p className="text-gray-400">Extract core requirements from any saved job and find gaps in your profile.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Selection and Trigger */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6">
                        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <FileSearch className="w-5 h-5 text-blue-400" /> Select Job to Analyze
                        </h2>

                        {state.jobs.length === 0 ? (
                            <div className="text-center py-6 text-gray-500 text-sm border border-dashed border-[#333] rounded-xl">
                                No jobs saved yet. <Link href="/jobs" className="text-blue-400 hover:underline">Go to Jobs</Link>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                <select
                                    value={selectedJobId}
                                    onChange={(e) => setSelectedJobId(e.target.value)}
                                    className="bg-[#111] border border-[#333] text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors w-full appearance-none cursor-pointer"
                                >
                                    <option value="" disabled>Select a saved job...</option>
                                    {state.jobs.map(job => (
                                        <option key={job.id} value={job.id}>
                                            {job.title} at {job.company}
                                        </option>
                                    ))}
                                </select>

                                <button
                                    onClick={handleAnalyze}
                                    disabled={!selectedJobId || isAnalyzing}
                                    className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                                >
                                    {isAnalyzing ? (
                                        <span className="animate-pulse">Analyzing JD Components...</span>
                                    ) : (
                                        <>Analyze Requirements <Zap className="w-4 h-4" /></>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>

                    {selectedJobAnalysis && (
                        <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl p-6 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[50px] pointer-events-none group-hover:bg-blue-500/30 transition-all" />
                            <h3 className="text-gray-300 font-medium text-sm mb-2">Overall Alignment</h3>
                            <div className="flex items-end gap-3">
                                <span className="text-5xl font-black text-white">{selectedJobAnalysis.alignmentScore}%</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Based on your current resume profile.</p>

                            {selectedJobAnalysis.alignmentScore < 70 && (
                                <Link href="/resume" className="mt-4 flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium py-2 rounded-lg transition-colors border border-white/10">
                                    Optimize Resume <ArrowRight className="w-4 h-4" />
                                </Link>
                            )}
                        </div>
                    )}
                </div>

                {/* Right Column: Results */}
                <div className="lg:col-span-2">
                    {!selectedJobAnalysis && !isAnalyzing ? (
                        <div className="h-full min-h-[400px] border border-[#222] bg-[#0a0a0a] rounded-2xl flex flex-col items-center justify-center text-gray-500 p-8 text-center">
                            <FileSearch className="w-16 h-16 text-[#333] mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">Ready to Decode</h3>
                            <p className="max-w-md">Select a job from your pipeline and hit analyze to extract core requirements and map them against your resume skills.</p>
                        </div>
                    ) : isAnalyzing ? (
                        <div className="h-full min-h-[400px] border border-blue-500/20 bg-[#0a0a0a] rounded-2xl flex flex-col items-center justify-center text-blue-400 p-8 text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-blue-500/5 animate-pulse" />
                            <Zap className="w-12 h-12 mb-4 animate-bounce" fill="currentColor" />
                            <h3 className="text-xl font-bold text-white mb-2 relative z-10">Extracting Intelligence...</h3>
                            <p className="max-w-md text-gray-400 relative z-10">Scanning job description, mapping semantic skills, and calculating alignment scores.</p>
                        </div>
                    ) : (
                        <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 h-full flex flex-col">
                            <div className="mb-6 pb-6 border-b border-[#222]">
                                <h2 className="text-xl font-bold text-white mb-1">Skill Gap Analysis</h2>
                                <p className="text-sm text-gray-400">For {selectedJob?.title} at {selectedJob?.company}</p>
                            </div>

                            <div className="space-y-6 flex-1">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Matches Found in Resume
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedJobAnalysis?.extractedSkills.filter(s => state.resumeData.skills.includes(s)).map(skill => (
                                            <div key={skill} className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                                                {skill}
                                            </div>
                                        ))}
                                        {selectedJobAnalysis?.extractedSkills.filter(s => state.resumeData.skills.includes(s)).length === 0 && (
                                            <span className="text-sm text-gray-500 italic">No exact matches found.</span>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4 text-yellow-500" /> Missing Core Skills
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedJobAnalysis?.extractedSkills.filter(s => !state.resumeData.skills.includes(s)).map(skill => (
                                            <div key={skill} className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                                                {skill}
                                            </div>
                                        ))}
                                        {selectedJobAnalysis?.extractedSkills.filter(s => !state.resumeData.skills.includes(s)).length === 0 && (
                                            <span className="text-sm text-emerald-500 italic">All extracted skills are present in your resume!</span>
                                        )}
                                    </div>

                                    {selectedJobAnalysis && selectedJobAnalysis.extractedSkills.filter(s => !state.resumeData.skills.includes(s)).length > 0 && (
                                        <div className="mt-6 p-4 bg-[#111] rounded-xl border border-[#333]">
                                            <p className="text-sm text-gray-300 mb-3">Adding these skills to your resume can increase your ATS score significantly for this role.</p>
                                            <Link href="/resume" className="text-xs font-bold text-black bg-white hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors inline-block">
                                                Go update Resume
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
