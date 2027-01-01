import Link from "next/link";
import { TitleEnding } from "@/components/site/TitleEnding";
import type { BlogPost } from "@/lib/posts";
import { Newsletter } from "@/components/site/Newsletter";
import { ReadingNext } from "@/components/site/ReadingNext";
import { ReadingProgress } from "@/components/site/ReadingProgress";

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function ContentBlock({ block }: { block: string }) {
  const trimmed = block.trim();

  if (trimmed === "---") {
    return (
      <div className="my-10">
        <div className="mx-auto h-px w-10 bg-[var(--color-border)]" />
      </div>
    );
  }

  if (trimmed === "meditate.") {
    return <p className="motif">meditate.</p>;
  }

  if (trimmed.startsWith("\u201C") || trimmed.startsWith('"')) {
    return <blockquote>{renderInlineFormatting(trimmed)}</blockquote>;
  }

  const isPunchLine =
    trimmed.length < 60 &&
    !trimmed.endsWith(".") &&
    !trimmed.includes(",") &&
    trimmed.split(" ").length <= 10;

  if (
    isPunchLine ||
    trimmed === "I did it." ||
    trimmed === "Generative AI. Hooked instantly." ||
    trimmed === "Then came the idea." ||
    trimmed === "The list got long. Fast." ||
    trimmed === "No. I refused." ||
    trimmed === "Then my car crashed." ||
    trimmed === "Let's make money." ||
    trimmed === "Let's get a job."
  ) {
    return <p className="punch">{renderInlineFormatting(trimmed)}</p>;
  }

  return <p>{renderInlineFormatting(trimmed)}</p>;
}

export default function BlogPostContent({ post }: { post: BlogPost }) {
  const blocks = post.content.split("\n\n");

  return (
    <main id="main" className="blog-doc article-doc">
      <Link href="/blog" className="blog-back">
        ← Back
      </Link>

      <header>
        <p className="blog-doc__label">Origin</p>
        <h1>
          <TitleEnding title={post.title} ending={post.ending} />
        </h1>
        <ReadingProgress id={post.slug}>
          {post.date} · {post.readTime}
        </ReadingProgress>
      </header>

      <article className="blog-body" data-reading-body tabIndex={-1}>
        {blocks.map((block, index) => (
          <ContentBlock key={index} block={block} />
        ))}
      </article>

      <ReadingNext current={"/blog/" + post.slug}>
        {post.slug === "take-a-walk-with-me" ? (
          <aside className="resource-next" aria-labelledby="story-resource-title">
            <p className="resource-kicker">Put it into practice</p>
            <h2 id="story-resource-title">Preparing for your own tech sales interview?</h2>
            <p>Use the free Interview Prep Scorecard to research the role, practice your examples, and choose what to improve next.</p>
            <Link href="/resources/interview-prep-scorecard">Get the free scorecard →</Link>
            <p className="resource-small">Printable PDF + accessible HTML. No email required.</p>
          </aside>
        ) : null}
      </ReadingNext>
      <Newsletter />

      <footer className="blog-footer">
        <Link href="/blog" className="blog-back" style={{ marginBottom: 16 }}>
          ← Back to writing
        </Link>
        <p>&copy; 2026 Cristian Sanchez-Aguilera</p>
      </footer>
    </main>
  );
}
