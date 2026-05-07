import type { ReactNode } from "react";
import { Frame, Viewport, HardwareBar } from "../components/ui";

interface GameLayoutProps {
  backgroundImage?: string;
  hardwareBarLeft?: ReactNode;
  hardwareBarCenter?: ReactNode;
  hardwareBarRight?: ReactNode;
  children: ReactNode;
}

export function GameLayout({
  backgroundImage,
  hardwareBarLeft,
  hardwareBarCenter,
  hardwareBarRight,
  children,
}: GameLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-100 lg:flex-row">
      <div
        className="min-h-[40vh] flex-1 bg-neutral-950 bg-cover bg-center"
        style={{
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        }}
      />

      <div className="flex-shrink-0 lg:h-screen lg:w-80">
        <Frame className="h-full">
          <HardwareBar
            leftSlot={hardwareBarLeft}
            centerSlot={hardwareBarCenter}
            rightSlot={hardwareBarRight}
          />
          <Viewport>
            <div className="max-h-[calc(100vh-6rem)] overflow-y-auto p-4">
              {children}
            </div>
          </Viewport>
        </Frame>
      </div>
    </div>
  );
}
