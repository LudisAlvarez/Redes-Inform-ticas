"use client"

interface SidebarProps {
  topics: string[]
  selectedTopic: string
  onTopicSelect: (topic: string) => void
}

export function Sidebar({ topics, selectedTopic, onTopicSelect }: SidebarProps) {
  return (
    <div className="w-80 bg-green-900 text-white p-6 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-white">Temas</h2>
      <nav className="space-y-2">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => onTopicSelect(topic)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
              selectedTopic === topic
                ? "bg-green-700 text-white font-medium"
                : "text-green-100 hover:bg-green-800 hover:text-white"
            }`}
          >
            {topic}
          </button>
        ))}
      </nav>
    </div>
  )
}
