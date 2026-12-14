import { Fragment } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/posts";
import { BlogSection, Newsletter, Who } from "@/components/Sections";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.sections[0]?.body } : {};
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <main>
      <section className="scene art-hero">
        <img src={post.image} alt="" className="scene-bg" />
        <div>
          <small>{post.date}</small>
          <h1>{post.title}</h1>
          <Who author={post.author} />
        </div>
      </section>
      <article className="art">
        <div className="art-share">
          <a href="#" aria-label="Share on Facebook">Fb</a>
          <a href="#" aria-label="Share on X">X</a>
          <a href="#" aria-label="Share on LinkedIn">In</a>
        </div>
        <div className="art-body">
          {post.sections.map((s) => (
            <Fragment key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </Fragment>
          ))}
          <p>
            <em>This article is general information and does not replace advice from a healthcare professional.</em>
          </p>
        </div>
        <div className="art-spacer"></div>
      </article>
      <BlogSection />
      <Newsletter />
    </main>
  );
}
