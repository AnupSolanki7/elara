import Link from "next/link";
import "./SectionHeader.scss";

interface Props {
  label?: string;
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export default function SectionHeader({ label, title, viewAllHref, viewAllLabel = "View all" }: Props) {
  return (
    <div className="section-header">
      <div className="left">
        {label && <span className="label">{label}</span>}
        <h2 className="title">{title}</h2>
      </div>
      {viewAllHref && (
        <Link href={viewAllHref} className="viewAll">
          {viewAllLabel} →
        </Link>
      )}
    </div>
  );
}
