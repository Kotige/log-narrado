import { FiBarChart2, FiCode, FiFeather } from "react-icons/fi";

const ICONS = {
  "web-dev": FiCode,
  "data-science": FiBarChart2,
  fabulario: FiFeather,
};

export default function ProjectIcon({ slug, size = 26, className = "" }) {
  const Icon = ICONS[slug];
  return Icon ? (
    <Icon size={size} className={className} aria-hidden="true" />
  ) : null;
}
