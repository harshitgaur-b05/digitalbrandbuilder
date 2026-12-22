import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBlogPosts } from "@/lib/source";

export default async function BlogSection() {
  const allPosts = await getBlogPosts();
  const recentPosts = allPosts
    .filter(p => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  if (recentPosts.length === 0) return null;

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-foreground md:text-[56px]">
            From our blog
          </h2>
          <Link href="/blog" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
            All articles
          </Link>
        </div>
        <div className="grid gap-x-10 md:grid-cols-3">
          {recentPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group flex flex-col border-t border-foreground/80 py-6">
              <p className="text-sm text-muted-foreground">{post.category} · {post.readTime}</p>
              <h3 className="mt-4 text-2xl font-medium leading-snug tracking-tight text-foreground transition-colors duration-150 group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-3 mb-6 line-clamp-2 leading-relaxed text-muted-foreground">{post.description}</p>
              <ArrowUpRight className="mt-auto size-5 text-foreground transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
