import Image from "next/image";
import { UserRound } from "lucide-react";
import { Localized } from "./locale";

// Update this path after Wayne approves a professional photograph.
const portrait: string | null = null;

export function ProfessionalPortrait({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`connect-portrait connect-professional-portrait ${featured ? "connect-portrait-featured" : ""} relative shrink-0 overflow-hidden`}>
      {portrait ? (
        <Image src={portrait} alt="Wayne Howlett" fill sizes={featured ? "(max-width: 480px) 105px, 160px" : "(max-width: 480px) 80px, 96px"} className="object-cover" />
      ) : (
        <div role="img" aria-label="Wayne Howlett — professional headshot placeholder" className="connect-portrait-placeholder">
          <UserRound className="connect-portrait-silhouette" aria-hidden="true" strokeWidth={1.1} />
          <span className="connect-portrait-caption"><Localized en="Professional headshot" pt="Foto profissional" es="Retrato profesional" /></span>
        </div>
      )}
    </div>
  );
}
