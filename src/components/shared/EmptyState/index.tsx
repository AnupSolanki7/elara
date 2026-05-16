import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import "./EmptyState.scss";

interface Props {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: React.ReactNode;
}

export default function EmptyState({ title, description, actionLabel, actionHref, icon }: Props) {
  return (
    <div className="empty-state">
      <div className="icon">{icon ?? <ShoppingBag size={24} />}</div>
      <h3 className="title">{title}</h3>
      <p className="description">{description}</p>
      {actionLabel && actionHref && (
        <div className="action">
          <Link href={actionHref} className="actionBtn">
            {actionLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
