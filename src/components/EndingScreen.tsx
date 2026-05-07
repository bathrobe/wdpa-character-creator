import { Frame, HardwareBar, Viewport } from "./ui";
import { PrimaryButton } from "./ui/buttons";

interface TrackedVariable {
  name: string;
  value: unknown;
}

interface EndingScreenProps {
  trackedVariables: TrackedVariable[];
  onReset: () => void;
}

function formatValue(value: unknown): string {
  if (value === undefined || value === null) return "unset";
  if (typeof value === "string") return value;
  return JSON.stringify(value);
}

function EndingScreen({ trackedVariables, onReset }: EndingScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4 text-neutral-900">
      <Frame className="w-full max-w-lg">
        <HardwareBar centerSlot={<span className="font-mono text-xs">Complete</span>} />
        <Viewport>
          <div className="p-8 text-center">
            <h1 className="mb-3 text-3xl font-semibold">The End</h1>
            <p className="mb-6 text-sm text-neutral-600">
              Replace this screen with your project-specific ending.
            </p>

            {trackedVariables.length > 0 && (
              <div className="mb-6 border-y border-neutral-200 py-4 text-left">
                <p className="mb-3 font-mono text-xs uppercase tracking-wide text-neutral-600">
                  Tracked Ink Variables
                </p>
                <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-xs">
                  {trackedVariables.map(({ name, value }) => (
                    <div key={name} className="contents">
                      <dt>{name}</dt>
                      <dd className="text-neutral-600">{formatValue(value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <PrimaryButton onClick={onReset}>Return to Title</PrimaryButton>
          </div>
        </Viewport>
      </Frame>
    </div>
  );
}

export default EndingScreen;

