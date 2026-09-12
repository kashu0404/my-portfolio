import { interests } from "../data/content";
import { BookIcon, CoffeeIcon, CameraIcon, CodeIcon, ChartIcon } from "./icons";

const ICONS = {
  book: BookIcon,
  coffee: CoffeeIcon,
  camera: CameraIcon,
  code: CodeIcon,
  chart: ChartIcon,
};

// Hardcoded to match the chip-*-text values in index.css — kept literal
// (not var()) since these render as raw SVG stroke attributes.
const ICON_COLOR = {
  blue: "#1b3a5e",
  green: "#2e5d34",
  gray: "#4a3b18",
  brown: "#7a4720",
};

const BADGE_BG_VAR = {
  blue: "var(--chip-blue-bg)",
  green: "var(--chip-green-bg)",
  gray: "var(--chip-gray-bg)",
  brown: "var(--chip-brown-bg)",
};

export default function InterestStrip() {
  return (
    <div className="interest-strip">
      {interests.map((item) => {
        const Icon = ICONS[item.icon];
        return (
          <div className="interest-item" key={item.key}>
            <div className="interest-badge" style={{ background: BADGE_BG_VAR[item.chip] }}>
              <Icon size={20} color={ICON_COLOR[item.chip]} />
            </div>
            <span className="interest-label">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
