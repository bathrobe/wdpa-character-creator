import { Frame, HardwareBar, Viewport } from "./ui";
import { PrimaryButton, SecondaryButton } from "./ui/buttons";

interface TitleScreenProps {
  title: string;
  subtitle: string;
  terminalLabel: string;
  version: string;
  copyright: string;
  onNewGame: () => void;
  onContinue: () => void;
  hasSave: boolean;
}

function TitleScreen({
  title,
  subtitle,
  terminalLabel,
  version,
  copyright,
  onNewGame,
  onContinue,
  hasSave,
}: TitleScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4 text-neutral-900">
      <Frame className="w-full max-w-lg">
        <HardwareBar
          leftSlot={<span className="font-mono text-xs">{terminalLabel}</span>}
          rightSlot={<span className="font-mono text-xs">{version}</span>}
        />

        <Viewport>
          <div className="p-8 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center border border-neutral-300 font-mono text-xl">
              VN
            </div>

            <h1 className="mb-2 text-3xl font-semibold">{title}</h1>
            <p className="mb-8 text-sm text-neutral-600">{subtitle}</p>

            <div className="flex flex-col items-center gap-3">
              <PrimaryButton onClick={onNewGame}>New Story</PrimaryButton>
              {hasSave && <SecondaryButton onClick={onContinue}>Resume Story</SecondaryButton>}
            </div>
          </div>
        </Viewport>

        <HardwareBar centerSlot={<span className="font-mono text-xs">{copyright}</span>} />
      </Frame>
    </div>
  );
}

export default TitleScreen;

