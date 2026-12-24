/**
 * Structured data. Injected as raw HTML so React never creates a <script>
 * element on client navigations (avoids React's dev warning). Search engines
 * read JSON-LD the same way wherever it sits in the document.
 */
export default function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <div hidden dangerouslySetInnerHTML={{ __html: `<script type="application/ld+json">${json}</script>` }} />;
}
