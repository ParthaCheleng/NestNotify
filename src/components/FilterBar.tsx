import { useState, useEffect } from "react";
import { Search, MapPin, Filter } from "lucide-react";

export type FilterState = {
    keyword: string;
    location: string;
    mode: string;
    experience: string;
    source: string;
    sort: 'Latest' | 'Match Score' | 'Salary';
};

interface FilterBarProps {
    onFilterChange: (filters: FilterState) => void;
}

export function FilterBar({ onFilterChange }: FilterBarProps) {
    const [filters, setFilters] = useState<FilterState>({
        keyword: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        sort: 'Latest'
    });

    useEffect(() => {
        onFilterChange(filters);
    }, [filters, onFilterChange]);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <div className="bg-[#0a0a0a] border border-[#222] rounded-2xl p-4 flex flex-col gap-4 sticky top-28 z-20 shadow-xl">
            {/* Search Top Row */}
            <div className="flex items-center gap-4 w-full">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        name="keyword"
                        value={filters.keyword}
                        onChange={handleInput}
                        placeholder="Search roles or companies..."
                        className="w-full bg-[#111] border border-[#333] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                </div>
            </div>

            {/* Dropdowns Row */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-[140px] relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <select
                        name="location"
                        value={filters.location}
                        onChange={handleInput}
                        className="w-full bg-[#111] border border-[#333] rounded-xl pl-9 pr-4 py-2 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                        <option value="">All Locations</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Pune">Pune</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Delhi">Delhi/NCR</option>
                        <option value="Remote">Remote</option>
                    </select>
                </div>

                <div className="flex-1 min-w-[140px]">
                    <select
                        name="mode"
                        value={filters.mode}
                        onChange={handleInput}
                        className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-2 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                        <option value="">All Modes</option>
                        <option value="Remote">Remote</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="Onsite">Onsite</option>
                    </select>
                </div>

                <div className="flex-1 min-w-[140px]">
                    <select
                        name="experience"
                        value={filters.experience}
                        onChange={handleInput}
                        className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-2 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                        <option value="">All Experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="0-1">0-1 Years</option>
                        <option value="1-3">1-3 Years</option>
                        <option value="3-5">3-5 Years</option>
                    </select>
                </div>

                <div className="flex-1 min-w-[140px]">
                    <select
                        name="source"
                        value={filters.source}
                        onChange={handleInput}
                        className="w-full bg-[#111] border border-[#333] rounded-xl px-4 py-2 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                        <option value="">All Sources</option>
                        <option value="LinkedIn">LinkedIn</option>
                        <option value="Naukri">Naukri</option>
                        <option value="Indeed">Indeed</option>
                    </select>
                </div>

                <div className="flex-1 min-w-[140px] relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                    <select
                        name="sort"
                        value={filters.sort}
                        onChange={handleInput}
                        className="w-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl pl-9 pr-4 py-2 text-sm appearance-none focus:outline-none focus:border-emerald-500 transition-colors font-medium"
                    >
                        <option value="Latest">Sort: Latest</option>
                        <option value="Match Score">Sort: Match Score</option>
                        <option value="Salary">Sort: Salary</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
