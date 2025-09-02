"use client"

import { Network } from "lucide-react"

interface TopNavigationProps {
  topics: string[]
  selectedTopic: string
  onTopicSelect: (topic: string) => void
}

export function TopNavigation({ topics, selectedTopic, onTopicSelect }: TopNavigationProps) {
  return (
    <div className="gradient-bg shadow-xl border-b border-border/20 animate-fade-in-up">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center gap-3 mb-6">
          <Network className="h-8 w-8 text-white animate-pulse-hover" />
          <h1 className="text-3xl font-bold text-white font-sans">Redes Informáticas</h1>
        </div>
        <nav className="flex flex-wrap gap-3">
          {topics.map((topic) => (
            <button
              key={topic}
              onClick={() => onTopicSelect(topic)}
              className={`px-5 py-3 rounded-xl smooth-transition text-sm font-medium shadow-lg hover:shadow-xl hover-lift ${
                selectedTopic === topic
                  ? "bg-white text-primary shadow-2xl scale-105"
                  : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20"
              }`}
            >
              {topic}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
