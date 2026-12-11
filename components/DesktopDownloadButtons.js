import { DESKTOP_DOWNLOADS } from "@/components/links";
import { AppleIcon, LinuxIcon, WindowsIcon } from "@/components/icons";

const ICONS = { macOS: AppleIcon, Windows: WindowsIcon, Linux: LinuxIcon };

// One button per desktop build, so every platform is offered wherever the
// desktop app is installed from.
export default function DesktopDownloadButtons() {
  return (
    <p style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
      {DESKTOP_DOWNLOADS.map(({ os, label, href }) => {
        const Icon = ICONS[os];
        return (
          <a key={href} href={href} className="btn">
            <Icon size={15} />
            {label}
          </a>
        );
      })}
    </p>
  );
}
