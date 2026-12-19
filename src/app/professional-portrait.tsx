import Image from "next/image";

// Update this path after Wayne approves a professional photograph.
const portrait: string | null = null;

export function ProfessionalPortrait() {
  return (
    <div className="connect-portrait connect-professional-portrait relative shrink-0 overflow-hidden">
      {portrait ? (
        <Image src={portrait} alt="Wayne Howlett" fill sizes="(max-width: 480px) 80px, 96px" className="object-cover" />
      ) : (
        <div role="img" aria-label="Wayne Howlett — professional headshot placeholder" className="connect-portrait-placeholder">
          <span aria-hidden="true">WH</span>
        </div>
      )}
    </div>
  );
}
