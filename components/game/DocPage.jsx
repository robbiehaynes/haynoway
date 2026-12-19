// A long-form page (privacy, terms, support, press) inside a panel, in the plain body font.
export default function DocPage({ children, html }) {
  return (
    <div className="gs-section">
      <div className="gs-wrap">
        <article className="gs-panel gs-doc">
          {children}
          {html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : null}
        </article>
      </div>
    </div>
  );
}
