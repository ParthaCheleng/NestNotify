"use client";

import { usePlatformStore, JobStatus, calculateMatchScore } from "@/lib/store";
import { Building2, MapPin, DollarSign, BookmarkPlus, ExternalLink, CheckCircle2, Briefcase } from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { JOBS_DATASET } from "@/data/jobs";
import { FilterBar, FilterState } from "@/components/FilterBar";
import { FocusCards, CardData } from "@/components/ui/focus-cards";

export default function JobsPage() {
    const { state, addJob } = usePlatformStore();
    const [showOnlyMatches, setShowOnlyMatches] = useState(false);

    const [filters, setFilters] = useState<FilterState>({
        keyword: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        sort: 'Latest'
    });

    const handleSaveJob = (job: typeof JOBS_DATASET[0], matchScore: number) => {
        addJob({
            id: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            salary: job.salaryRange,
            matchScore,
            status: 'Saved',
            jdText: job.description
        });
    };

    // Calculate matches and apply filters
    const processedJobs = useMemo(() => {
        let result = JOBS_DATASET.map(job => ({
            ...job,
            calculatedMatch: calculateMatchScore(job, state.preferences)
        }));

        // Filter: Threshold Toggle
        if (showOnlyMatches && state.preferences.minMatchScore > 0) {
            result = result.filter(j => j.calculatedMatch >= state.preferences.minMatchScore);
        }

        // Apply strict AND filters from the FilterBar
        if (filters.keyword) {
            const kw = filters.keyword.toLowerCase();
            result = result.filter(j => j.title.toLowerCase().includes(kw) || j.company.toLowerCase().includes(kw));
        }
        if (filters.location) {
            result = result.filter(j => j.location.toLowerCase().includes(filters.location.toLowerCase()));
        }
        if (filters.mode) {
            result = result.filter(j => j.mode === filters.mode);
        }
        if (filters.experience) {
            result = result.filter(j => j.experience === filters.experience);
        }
        if (filters.source) {
            result = result.filter(j => j.source === filters.source);
        }

        // Sort Data
        result.sort((a, b) => {
            if (filters.sort === 'Match Score') {
                return b.calculatedMatch - a.calculatedMatch;
            } else if (filters.sort === 'Salary') {
                // Extremely naive salary extraction (just pulling the first number to sort)
                const extractNum = (str: string) => parseInt(str.replace(/\D/g, '')) || 0;
                return extractNum(b.salaryRange) - extractNum(a.salaryRange);
            } else {
                // Default: Latest (postedDaysAgo ascending = lower is more recent)
                return a.postedDaysAgo - b.postedDaysAgo;
            }
        });

        return result;
    }, [filters, state.preferences]);


    return (
        <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 font-serif">Job Intelligence Engine</h1>
                    <p className="text-gray-400">Discover right-fit roles and track them through your pipeline.</p>
                </div>

                {/* Match Toggle Slider */}
                <div className="flex items-center gap-3 bg-[#0a0a0a] border border-[#222] px-4 py-2 rounded-xl">
                    <span className="text-sm font-medium text-gray-300">Show Matches Only ({state.preferences.minMatchScore}%+)</span>
                    <button
                        onClick={() => setShowOnlyMatches(!showOnlyMatches)}
                        className={cn(
                            "w-11 h-6 rounded-full transition-colors relative",
                            showOnlyMatches ? "bg-emerald-500" : "bg-[#333]"
                        )}
                    >
                        <div className={cn(
                            "absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform",
                            showOnlyMatches ? "translate-x-5" : "translate-x-0"
                        )} />
                    </button>
                </div>
            </div>

            {/* Global Search & Filters */}
            <FilterBar onFilterChange={setFilters} />

            {/* Discover Content */}
            {processedJobs.length > 0 ? (
                <FocusCards cards={processedJobs.map((job, index) => {
                    const isAlreadySaved = state.jobs.some(j => j.title === job.title && j.company === job.company);

                    let badgeColor = "bg-[#222]/80 text-gray-300 border-[#333]";
                    if (job.calculatedMatch >= 80) badgeColor = "bg-green-500/20 text-green-400 border-green-500/30";
                    else if (job.calculatedMatch >= 60) badgeColor = "bg-amber-500/20 text-amber-400 border-amber-500/30";
                    else if (job.calculatedMatch >= 40) badgeColor = "bg-blue-500/20 text-blue-400 border-blue-500/30";

                    const UNSPLASH_IMAGES = [
                        "https://images.unsplash.com/photo-1518710843675-2540dd79065c?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=3272&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=3374&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1600271772470-bd22a42787b3?q=80&w=3072&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=3070&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3",
                        "https://images.unsplash.com/photo-1507041957456-9c397ce39c97?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3"
                    ];

                    return {
                        title: job.title,
                        src: UNSPLASH_IMAGES[index % UNSPLASH_IMAGES.length],
                        content: (
                            <div className="flex flex-col h-full z-10 w-full">
                                <div className="flex justify-between items-start mb-2 w-full">
                                    <div className="flex-1 pr-2">
                                        <h2 className="text-xl font-bold text-white font-serif tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight mb-1">{job.title}</h2>
                                        <p className="text-sm text-gray-200 font-medium flex items-center gap-1.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                                            <Building2 className="w-3.5 h-3.5" /> {job.company}
                                        </p>
                                    </div>
                                    <div className={cn("px-2 py-1 rounded-md font-bold text-xs flex flex-col items-center border backdrop-blur-md shadow-lg shrink-0", badgeColor)}>
                                        <span>{job.calculatedMatch}%</span>
                                        <span className="text-[9px] uppercase font-medium opacity-80">Match</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5 text-xs text-gray-200 mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-1 font-medium">
                                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {job.location} ({job.mode})</span>
                                    <span className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" /> {job.salaryRange}</span>
                                </div>

                                <div className="flex flex-wrap gap-1.5 mb-auto">
                                    {job.skills.slice(0, 3).map(skill => (
                                        <span key={skill} className="text-[10px] bg-black/60 border border-white/10 text-gray-200 px-2.5 py-1 rounded-full backdrop-blur-md flex items-center">
                                            {skill}
                                        </span>
                                    ))}
                                    {job.skills.length > 3 && (
                                        <span className="text-[10px] bg-black/60 border border-white/10 text-gray-400 px-2.5 py-1 rounded-full backdrop-blur-md flex items-center shadow-lg">
                                            +{job.skills.length - 3}
                                        </span>
                                    )}
                                </div>

                                <div className="flex flex-col gap-2 mt-5 pt-4 border-t border-white/10 w-full">
                                    <div className="flex items-center justify-between gap-3 w-full">
                                        <a
                                            href={job.applyUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="bg-white text-black hover:bg-gray-200 flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-xl"
                                        >
                                            <ExternalLink className="w-4 h-4" /> Apply
                                        </a>

                                        {isAlreadySaved ? (
                                            <button disabled className="bg-[#111]/80 text-emerald-500/50 border border-emerald-500/20 flex-1 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 cursor-not-allowed backdrop-blur-md">
                                                <CheckCircle2 className="w-4 h-4" /> Saved
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleSaveJob(job, job.calculatedMatch)}
                                                className="bg-emerald-500 hover:bg-emerald-600 text-black flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-500/20"
                                            >
                                                <BookmarkPlus className="w-4 h-4" /> Save
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    };
                })} />
            ) : (
                <div className="py-24 text-center flex flex-col items-center justify-center border border-[#222] rounded-3xl bg-[#0a0a0a]">
                    <Briefcase className="w-16 h-16 text-[#333] mb-6" />
                    <h3 className="text-2xl font-serif text-white mb-2 tracking-tight">No jobs match your search</h3>
                    <p className="text-gray-400 max-w-sm">
                        Try adjusting your filters or search keywords to find more opportunities.
                    </p>
                </div>
            )}
        </div>
    );
}
