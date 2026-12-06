import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import DraftBadge from "@/components/DraftBadge";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { POSTS } from "@/lib/content";
import { withBasePath } from "@/lib/basePath";
import { paragraphs } from "@/lib/paragraphs";
import type { Metadata } from "next";

export function generateStaticParams() {
    return POSTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const post = POSTS.find((p) => p.id === params.slug);
    if (!post) return {};
    return { title: `${post.title} — Megan Riel-Mehan` };
}

export default function PostPage({ params }: { params: { slug: string } }) {
    const post = POSTS.find((p) => p.id === params.slug);
    if (!post) notFound();

    const imgTone = post.tag.label === "Fine Art" ? "mustard" : "teal";

    return (
        <main>
            <div className="container">
                <Link href="/notebook" className="back">
                    <ArrowLeft size={16} /> Notebook
                </Link>
                <header className="article-head">
                    <div
                        style={{
                            display: "flex",
                            gap: 12,
                            alignItems: "center",
                        }}
                    >
                        <span className="meta">
                            {post.date} · {post.read} · {post.tag.label}
                        </span>
                        {post.public === false && <DraftBadge />}
                    </div>
                    <h1 className="article-title">{post.title}</h1>
                </header>
            </div>

            <div className="container article-hero">
                {post.coverImage ? (
                    <div
                        className="imgph"
                        style={{ position: "relative", aspectRatio: "16 / 9" }}
                    >
                        <Image
                            src={withBasePath(post.coverImage)}
                            alt={`${post.title} cover`}
                            fill
                            sizes="(max-width: 860px) 100vw, 860px"
                            style={{ objectFit: "cover" }}
                            unoptimized={post.coverImage.endsWith(".gif")}
                        />
                    </div>
                ) : (
                    <ImagePlaceholder tone={imgTone} label="Cover" />
                )}
            </div>

            <div className="container">
                <div className="article-body prose-col">
                    <p className="lead">
                        {post.lead}
                    </p>
                    {paragraphs(post.body1).map((t, i) => <p key={`b1-${i}`}>{t}</p>)}
                    {post.h1 && <h3>{post.h1}</h3>}
                    {paragraphs(post.body2).map((t, i) => <p key={`b2-${i}`}>{t}</p>)}
                    {paragraphs(post.body3).map((t, i) => <p key={`b3-${i}`}>{t}</p>)}
                    {post.url && (
                        <p>
                            <a
                                href={post.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-arrow"
                            >
                                Read the paper <ExternalLink size={15} />
                            </a>
                        </p>
                    )}
                </div>
            </div>
        </main>
    );
}
