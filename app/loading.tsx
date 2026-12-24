export default function Loading() {
  return (
    <div className="skel-page" aria-busy="true" aria-label="Loading portfolio">
      <div className="skel-header">
        <div className="skel-nav-shell">
          <div className="skel-brand">
            <span className="skel-block skel-mark-box" />
            <span className="skel-block skel-mark-text" />
          </div>
          <div className="skel-links">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="skel-block skel-link" />
            ))}
          </div>
          <span className="skel-block skel-btn" />
        </div>
      </div>

      <div className="skel-hero">
        <div className="skel-kicker">
          <span className="skel-block skel-line-sm" />
          <span className="skel-block skel-line-lg" />
        </div>

        <div className="skel-stage">
          <span className="skel-block skel-wordmark" />
          <span className="skel-block skel-portrait" />
        </div>

        <div className="skel-footer-row">
          <div className="skel-actions">
            <span className="skel-block skel-pill" />
            <span className="skel-block skel-pill-sm" />
          </div>
          <span className="skel-block skel-scroll" />
        </div>
      </div>
    </div>
  );
}
