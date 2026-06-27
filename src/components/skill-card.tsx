import type { SkillCategory } from "@/data/skills"

export default function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <div className="p-4 rounded-lg bg-card border">
      <h3 className="font-semibold text-primary mb-3">{category.category}</h3>
      <div className="space-y-2">
        {category.skills.map((skill) => (
          <div key={skill.name} className="flex items-center justify-between">
            <span className="text-sm">{skill.name}</span>
            <span className="text-xs text-muted-foreground">{skill.level}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
