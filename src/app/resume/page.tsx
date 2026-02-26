"use client";

import { usePlatformStore } from "@/lib/store";
import { FileText, Plus, X, AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function ResumePage() {
    const { state, updateResume } = usePlatformStore();

    const [content, setContent] = useState(state.resumeData.content);
    const [skills, setSkills] = useState<string[]>(state.resumeData.skills);
    const [newSkill, setNewSkill] = useState("");

    // Auto-save changes to global store
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (content !== state.resumeData.content || skills.length !== state.resumeData.skills.length) {
                updateResume(content, skills);
            }
        }, 500); // 500ms debounce
        return () => clearTimeout(timeoutId);
    }, [content, skills, state.resumeData.content, state.resumeData.skills.length, updateResume]);

    const handleAddSkill = (skillToAdd: string) => {
        const normalized = skillToAdd.trim();
        if (normalized && !skills.includes(normalized)) {
            setSkills(prev => [...prev, normalized]);
            setNewSkill("");
        }
    };

    const handleRemoveSkill = (skillToRemove: string) => {
        setSkills(prev => prev.filter(s => s !== skillToRemove));
    };

    // Missing Skills Logic (across all analyzed JDs)
    const allRequiredSkills = new Set(Object.values(state.jdAnalyses).flatMap(a => a.extractedSkills));
    const missingSkills = Array.from(allRequiredSkills).filter(s => !skills.includes(s));

    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">AI Resume Builder</h1>
                    <p className="text-gray-400">Optimize your profile content to maximize your deterministic ATS score.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Editor Area */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 flex flex-col h-[500px]">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-purple-400" /> Resume Content Area
                            </h2>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <RefreshCw className="w-3 h-3" /> Auto-saving to Platform
                            </div>
                        </div>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full flex-1 bg-[#111] border border-[#333] rounded-xl p-4 text-gray-300 focus:outline-none focus:border-purple-500 transition-colors resize-none text-sm leading-relaxed"
                            placeholder="Write your professional summary, experience, and projects here..."
                        />
                    </div>

                    <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6">
                        <h2 className="text-lg font-bold text-white mb-4">Core Skills</h2>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {skills.map(skill => (
                                <div key={skill} className="bg-purple-500/10 border border-purple-500/20 text-purple-400 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 group">
                                    {skill}
                                    <button onClick={() => handleRemoveSkill(skill)} className="text-purple-400/50 hover:text-purple-400">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill(newSkill)}
                                placeholder="Add a skill (e.g. Next.js, System Design)"
                                className="bg-[#111] border border-[#333] rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 flex-1"
                            />
                            <button
                                onClick={() => handleAddSkill(newSkill)}
                                className="bg-purple-500 hover:bg-purple-600 text-black px-4 py-2 rounded-lg transition-colors flex items-center justify-center font-bold"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Side Panel: ATS Score & Suggestions */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="bg-gradient-to-br from-[#0a0a0a] to-purple-900/10 border border-[#222] rounded-2xl p-6 relative overflow-hidden flex flex-col items-center justify-center py-10">
                        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />

                        <h3 className="text-gray-400 font-medium text-sm mb-4">Live ATS Score</h3>

                        <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="60" stroke="#222" strokeWidth="8" fill="none" />
                                <circle
                                    cx="64" cy="64" r="60"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeDasharray="377"
                                    strokeDashoffset={377 - (377 * state.resumeData.atsScore) / 100}
                                    className={cn("transition-all duration-1000", state.resumeData.atsScore >= 70 ? "text-emerald-500" : state.resumeData.atsScore >= 40 ? "text-yellow-500" : "text-red-500")}
                                />
                            </svg>
                            <div className="absolute text-4xl font-black text-white">
                                {state.resumeData.atsScore}
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 text-center max-w-[200px]">
                            Score updates automatically based on content length and key skill matches.
                        </p>
                    </div>

                    <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 flex-1">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-purple-400" /> Platform Suggestions
                        </h3>

                        <div className="space-y-4">
                            {missingSkills.length > 0 ? (
                                <div>
                                    <p className="text-xs text-gray-400 mb-3 block">Add these skills missing from your analyzed JDs to boost your score:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {missingSkills.map(skill => (
                                            <button
                                                key={skill}
                                                onClick={() => handleAddSkill(skill)}
                                                className="bg-[#111] border border-[#333] hover:border-purple-500/50 text-gray-300 hover:text-purple-400 px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors"
                                            >
                                                <Plus className="w-3 h-3" /> {skill}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-start gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-emerald-400">All known skills covered</p>
                                        <p className="text-xs text-emerald-500/70 mt-1">Your resume contains all skills extracted from your analyzed job descriptions.</p>
                                    </div>
                                </div>
                            )}

                            {content.length < 300 && (
                                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-500 text-sm">
                                    <span className="font-bold block mb-1">Content too brief</span>
                                    <span className="text-xs opacity-80">Add more robust descriptions of your experiences and projects to improve parser confidence.</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
