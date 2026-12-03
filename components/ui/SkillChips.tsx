// `light` is for chips on the white LogoCards: fixed light-theme slate values instead of the dark-theme tokens.
const CHIP_STYLES = {
  dark: "c-base11 bg-base2A b-base5A hover:c-base12 hover:b-base7A",
  light: "c-[#60646c] bg-[#f9f9fb] b-[#e0e1e6] hover:c-[#1c2024] hover:b-[#b9bbc6]",
};

export default function SkillChips({
  skills,
  variant = "dark",
  label = "Skills",
  className = "",
}: {
  skills?: string[];
  variant?: keyof typeof CHIP_STYLES;
  /** the list's accessible name, in the page's language */
  label?: string;
  className?: string;
}) {
  if (!skills || skills.length === 0) return null;
  return (
    <ul role="list" aria-label={label} className={`flex flex-wrap gap-1.5 ${className}`}>
      {skills.map((skill) => (
        <li key={skill} className={`py-1 px-3 text-xs b-1 rd-1 transition-colors duration-200 ${CHIP_STYLES[variant]}`}>
          {skill}
        </li>
      ))}
    </ul>
  );
}
