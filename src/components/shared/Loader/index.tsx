import "./Loader.scss";

export function Spinner() {
  return (
    <div className="spinner">
      <div className="ring" />
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeletonImg" />
      <div className="skeletonBody">
        <div className="skeletonLine medium" />
        <div className="skeletonLine short" />
        <div className="skeletonLine short" />
      </div>
    </div>
  );
}
