import Image from "next/image";

// Approved professional portrait shared by every headshot instance.
const portrait: string | null = "/wayne-howlett-headshot.webp";

export function ProfessionalPortrait({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`connect-portrait connect-professional-portrait ${featured ? "connect-portrait-featured" : ""} relative shrink-0 overflow-hidden`}>
      {portrait ? (
        <Image src={portrait} alt="Wayne Howlett" fill sizes={featured ? "(max-width: 480px) 105px, 160px" : "(max-width: 480px) 80px, 96px"} className="object-cover" />
      ) : (
        <div aria-hidden="true" className="connect-portrait-placeholder">
          <span className="connect-portrait-monogram">WH</span>
        </div>
      )}
    </div>
  );
}
