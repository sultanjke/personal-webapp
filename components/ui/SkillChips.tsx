export default function SkillChips({ skills, className = "" }: { skills?: string[]; className?: string }) {
  if (!skills || skills.length === 0) return null;
  return (
    <ul role="list" aria-label="Skills" className={`flex flex-wrap gap-1.5 ${className}`}>
      {skills.map((skill) => (
        <li
          key={skill}
          className="py-1 px-3 text-xs c-base11 bg-base2A b-1 b-base5A rd-1 transition-colors duration-200 hover:c-base12 hover:b-base7A"
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}
