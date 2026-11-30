/**
 * Hidden anti-spam field. People never see or reach it (off-screen, skipped by
 * keyboard and screen readers); simple bots fill in every input. The server
 * silently discards any submission where it has a value.
 */
export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
