"use client";

import { usePlatformStore } from "@/lib/store";
import { Settings, Save, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function SettingsPage() {
    const { state, updatePreferences } = usePlatformStore();
    const [saved, setSaved] = useState(false);

    // Local state for the form so we don't update global state on every keystroke
    const [formData, setFormData] = useState(state.preferences);

    // Sync formData if state.preferences changes (e.g. initial load)
    useEffect(() => {
        setFormData(state.preferences);
    }, [state.preferences]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayChange = (name: string, value: string) => {
        setFormData(prev => {
            const currentArray = prev[name as keyof typeof prev] as string[];
            if (currentArray.includes(value)) {
                return { ...prev, [name]: currentArray.filter(i => i !== value) };
            } else {
                return { ...prev, [name]: [...currentArray, value] };
            }
        });
    };

    const handleSave = () => {
        updatePreferences(formData);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 font-serif">Preferences</h1>
                    <p className="text-gray-400">Configure your job matching engine rules.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-emerald-500 hover:bg-emerald-600 text-black px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                >
                    {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Save Preferences</>}
                </button>
            </div>

            <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-6 lg:p-8 max-w-4xl flex flex-col gap-8">

                {/* Role Keywords */}
                <div className="flex flex-col gap-2">
                    <label className="text-white font-medium">Role Keywords</label>
                    <p className="text-sm text-gray-400 mb-2">Comma separated list of job titles (e.g., React Developer, Frontend Engineer)</p>
                    <input
                        type="text"
                        name="roleKeywords"
                        value={formData.roleKeywords}
                        onChange={handleChange}
                        placeholder="e.g. React, Node.js, Frontend..."
                        className="bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors w-full"
                    />
                </div>

                {/* Preferred Locations */}
                <div className="flex flex-col gap-2">
                    <label className="text-white font-medium">Preferred Locations</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {['Bangalore', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Delhi', 'Remote'].map(loc => (
                            <button
                                key={loc}
                                onClick={() => handleArrayChange('preferredLocations', loc)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${formData.preferredLocations.includes(loc)
                                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                                        : 'bg-[#111] border-[#333] text-gray-400 hover:border-gray-500'
                                    }`}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Work Mode */}
                <div className="flex flex-col gap-2">
                    <label className="text-white font-medium">Work Mode</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                            <button
                                key={mode}
                                onClick={() => handleArrayChange('preferredMode', mode)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${formData.preferredMode.includes(mode)
                                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                                        : 'bg-[#111] border-[#333] text-gray-400 hover:border-gray-500'
                                    }`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Experience Level */}
                    <div className="flex flex-col gap-2">
                        <label className="text-white font-medium">Experience Level</label>
                        <select
                            name="experienceLevel"
                            value={formData.experienceLevel}
                            onChange={handleChange}
                            className="bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-emerald-500 transition-colors"
                        >
                            <option value="Fresher">Fresher</option>
                            <option value="0-1">0-1 Years</option>
                            <option value="1-3">1-3 Years</option>
                            <option value="3-5">3-5 Years</option>
                        </select>
                    </div>

                    {/* Minimum Match Score */}
                    <div className="flex flex-col gap-2">
                        <label className="text-white font-medium">Minimum Match Score ({formData.minMatchScore}%)</label>
                        <input
                            type="range"
                            name="minMatchScore"
                            min="0"
                            max="100"
                            step="5"
                            value={formData.minMatchScore}
                            onChange={handleChange}
                            className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-emerald-500 mt-4"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>0%</span>
                            <span>Show Only Highly Relevant Jobs</span>
                            <span>100%</span>
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div className="flex flex-col gap-2">
                    <label className="text-white font-medium">Core Skills</label>
                    <p className="text-sm text-gray-400 mb-2">Comma separated list of your strongest skills to boost scores</p>
                    <input
                        type="text"
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="e.g. JavaScript, Python, AWS, Docker..."
                        className="bg-[#111] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors w-full"
                    />
                </div>

            </div>
        </div>
    );
}
