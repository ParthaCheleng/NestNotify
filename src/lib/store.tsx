"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { JobListing } from "@/data/jobs";

export type JobStatus =
    | 'Saved'
    | 'Applied'
    | 'Interview Scheduled'
    | 'Interview Completed'
    | 'Offer'
    | 'Rejected';

export type Job = {
    id: string; // references JobListing id
    title: string;
    company: string;
    location: string;
    salary: string;
    matchScore: number;
    status: JobStatus;
    jdText?: string;
    dateSaved: string;
};

export type Skill = {
    name: string;
    isPresent: boolean;
};

export type JDAnalysis = {
    jobId: string;
    extractedSkills: string[];
    alignmentScore: number;
};

export type ResumeData = {
    atsScore: number;
    content: string;
    skills: string[];
};

export type JobPreferences = {
    roleKeywords: string;
    preferredLocations: string[];
    preferredMode: string[];
    experienceLevel: string;
    skills: string;
    minMatchScore: number;
};

export type GlobalState = {
    preferences: JobPreferences;
    themeMode: 'light' | 'dark';
    jobs: Job[];
    jdAnalyses: Record<string, JDAnalysis>;
    resumeData: ResumeData;
    readinessScore: number;
    lastActivity: string;
};

export const calculateMatchScore = (job: JobListing, prefs: JobPreferences): number => {
    let score = 0;

    const roleKeywords = prefs.roleKeywords.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    const prefSkills = prefs.skills.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

    // +25 -> roleKeyword in title
    if (roleKeywords.some(keyword => job.title.toLowerCase().includes(keyword))) {
        score += 25;
    }

    // +15 -> roleKeyword in description
    if (roleKeywords.some(keyword => job.description.toLowerCase().includes(keyword))) {
        score += 15;
    }

    // +15 -> location match
    if (prefs.preferredLocations.some(loc => job.location.toLowerCase().includes(loc.toLowerCase()))) {
        score += 15;
    }

    // +10 -> mode match
    if (prefs.preferredMode.includes(job.mode)) {
        score += 10;
    }

    // +10 -> experience match
    if (prefs.experienceLevel === job.experience) {
        score += 10;
    }

    // +15 -> skill overlap (any skill match gives the full 15 points per spec or scalable? Spec says "+15 skill overlap", we'll do: if any pref skill is in job skills)
    if (prefSkills.some(skill => job.skills.map(s => s.toLowerCase()).includes(skill))) {
        score += 15;
    }

    // +5 -> postedDaysAgo <= 2
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // +5 -> source === LinkedIn
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(100, Math.max(0, score));
};

type StoreContextType = {
    state: GlobalState;
    dispatch: React.Dispatch<React.SetStateAction<GlobalState>>;
    addJob: (job: Omit<Job, 'dateSaved'>) => void;
    updateJobStatus: (id: string, status: JobStatus) => void;
    analyzeJD: (jobId: string, text: string) => void;
    updateResume: (content: string, skills: string[]) => void;
    updatePreferences: (prefs: Partial<JobPreferences>) => void;
};

const defaultPreferences: JobPreferences = {
    roleKeywords: "",
    preferredLocations: [],
    preferredMode: [],
    experienceLevel: "Fresher",
    skills: "",
    minMatchScore: 40
};

const defaultState: GlobalState = {
    preferences: defaultPreferences,
    themeMode: 'dark',
    jobs: [], // Start empty, wait for localStorage
    jdAnalyses: {},
    resumeData: {
        atsScore: 65,
        content: "Experienced developer with skills in React and Node.",
        skills: ["React", "Node", "JavaScript", "TypeScript"]
    },
    readinessScore: 72,
    lastActivity: new Date().toISOString()
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Helper function to calculate readiness score
const calculateReadinessScore = (state: GlobalState): number => {
    // Job Match Quality (30%): Average of saved jobs' match score
    const avgMatchScore = state.jobs.length > 0
        ? state.jobs.reduce((acc, job) => acc + (job.matchScore || 50), 0) / state.jobs.length
        : 50; // Default if no jobs

    // JD Skill Alignment (25%): Average of JD analysis alignment scores
    const analyses = Object.values(state.jdAnalyses);
    const avgAlignment = analyses.length > 0
        ? analyses.reduce((acc, an) => acc + an.alignmentScore, 0) / analyses.length
        : 50; // Default

    // Resume ATS Score (25%)
    const atsScore = state.resumeData.atsScore;

    // Application Progress (10%): Percentage of jobs applied to or further
    const activeApps = state.jobs.filter(j => j.status !== 'Saved' && j.status !== 'Rejected').length;
    const appProgressScore = state.jobs.length > 0 ? Math.min((activeApps / Math.max(state.jobs.length, 1)) * 100 * 2, 100) : 0;

    // Practice Completion (10%): Fixed mock value for now
    const practiceScore = 60;

    const totalScore =
        (avgMatchScore * 0.30) +
        (avgAlignment * 0.25) +
        (atsScore * 0.25) +
        (appProgressScore * 0.10) +
        (practiceScore * 0.10);

    return Math.round(totalScore);
};

export const PlatformProvider = ({ children }: { children: ReactNode }) => {
    const [state, setState] = useState<GlobalState>(defaultState);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initial Load from localStorage
    useEffect(() => {
        const savedJobsStr = localStorage.getItem('jobTrackerSavedJobs');
        const savedPrefsStr = localStorage.getItem('jobTrackerPreferences');

        let loadedJobs = [];
        let loadedPrefs = defaultPreferences;

        if (savedJobsStr) {
            try { loadedJobs = JSON.parse(savedJobsStr); } catch (e) { }
        }
        if (savedPrefsStr) {
            try { loadedPrefs = { ...defaultPreferences, ...JSON.parse(savedPrefsStr) }; } catch (e) { }
        }

        setState(prev => ({
            ...prev,
            jobs: loadedJobs,
            preferences: loadedPrefs
        }));
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever jobs or preferences change
    useEffect(() => {
        if (!isLoaded) return;
        localStorage.setItem('jobTrackerSavedJobs', JSON.stringify(state.jobs));
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(state.preferences));
    }, [state.jobs, state.preferences, isLoaded]);

    // Recalculate readiness score whenever dependent data changes
    useEffect(() => {
        const newScore = calculateReadinessScore(state);
        if (newScore !== state.readinessScore) {
            setState(prev => ({ ...prev, readinessScore: newScore }));
        }
    }, [state.jobs, state.jdAnalyses, state.resumeData.atsScore]);

    const addJob = (job: Omit<Job, 'dateSaved'>) => {
        // Prevent duplicates
        if (state.jobs.some(j => j.id === job.id)) return;

        setState(prev => ({
            ...prev,
            jobs: [
                { ...job, dateSaved: new Date().toISOString() },
                ...prev.jobs
            ]
        }));
    };

    const updateJobStatus = (id: string, status: JobStatus) => {
        setState(prev => ({
            ...prev,
            jobs: prev.jobs.map(j => j.id === id ? { ...j, status } : j)
        }));
    };

    const updatePreferences = (prefs: Partial<JobPreferences>) => {
        setState(prev => ({
            ...prev,
            preferences: { ...prev.preferences, ...prefs }
        }));
    };

    const analyzeJD = (jobId: string, text: string) => {
        const dummySkills = ["React", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL"];
        const matchCount = dummySkills.filter(s => state.resumeData.skills.includes(s)).length;
        const alignment = Math.round((matchCount / dummySkills.length) * 100) || 40;

        setState(prev => ({
            ...prev,
            jdAnalyses: {
                ...prev.jdAnalyses,
                [jobId]: {
                    jobId,
                    extractedSkills: dummySkills,
                    alignmentScore: alignment
                }
            }
        }));
    };

    const updateResume = (content: string, skills: string[]) => {
        const atsScore = Math.min(100, Math.round((content.length / 500) * 50 + (skills.length / 10) * 50));
        setState(prev => ({
            ...prev,
            resumeData: { content, skills, atsScore }
        }));
    };

    return (
        <StoreContext.Provider value={{ state, dispatch: setState, addJob, updateJobStatus, analyzeJD, updateResume, updatePreferences }}>
            {children}
        </StoreContext.Provider>
    );
};

export const usePlatformStore = () => {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error("usePlatformStore must be used within a PlatformProvider");
    }
    return context;
};
