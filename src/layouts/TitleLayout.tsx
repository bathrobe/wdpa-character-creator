import type { ReactNode } from "react";
import { Frame, Viewport, HardwareBar } from "../components/ui";

interface TitleLayoutProps {
  topHardwareBar?: ReactNode;
  bottomHardwareBar?: ReactNode;
  children: ReactNode; // Viewport content
}

export function TitleLayout({
  topHardwareBar,
  bottomHardwareBar,
  children,
}: TitleLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
      <Frame>
        {topHardwareBar && (
          <HardwareBar
            centerSlot={topHardwareBar}
          />
        )}
        <Viewport>
          <div className="p-8">{children}</div>
        </Viewport>
        {bottomHardwareBar && (
          <HardwareBar
            centerSlot={bottomHardwareBar}
          />
        )}
      </Frame>
    </div>
  );
}
