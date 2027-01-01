// Keep the original title (also used in links and metadata) as the source of truth.
export function TitleEnding({ title, ending }: { title: string; ending?: string }) {
  const accent = ending ?? title.slice(title.lastIndexOf(" ") + 1);
  if (!accent || !title.endsWith(" " + accent)) return title;

  return (
    <>
      {title.slice(0, -accent.length)}
      <em>{accent}</em>
    </>
  );
}
