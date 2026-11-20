import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import ContentLayout from "./ContentLayout";
import CtaBand from "./CtaBand";
import JsonLd from "./JsonLd";
import RelatedLinks, { type RelatedLink } from "./RelatedLinks";
import type { ArticleMeta } from "@/lib/articles";
import { articleSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export default function ArticleLayout({
  article,
  children,
  related,
  toc,
}: {
  article: ArticleMeta;
  children: ReactNode;
  related: RelatedLink[];
  toc?: { href: string; label: string }[];
}) {
  const date = new Date(article.dateModified + "T12:00:00");
  return (
    <>
      <JsonLd
        data={articleSchema({
          headline: article.title,
          description: article.description,
          path: article.path,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          image: article.photo.src.src,
        })}
      />
      <section className="border-b border-line bg-sand">
        <div className="container-site py-14 md:py-20">
          <Breadcrumbs items={[{ name: "Resources", path: "/resources/" }, { name: article.title, path: article.path }]} />
          <p className="eyebrow mt-8">Resources</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,1.3rem+2.4vw,3.2rem)] leading-[1.1] text-charcoal">{article.title}</h1>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 text-sm text-stone">
            By <span className="font-semibold text-ink">{site.owner}, {site.name}</span>
            <span className="mx-2 text-line">|</span>
            <time dateTime={article.dateModified}>
              Updated {date.toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}
            </time>
            <span className="mx-2 text-line">|</span>
            {article.readMinutes} min read
          </p>
        </div>
      </section>
      <div className="bg-cream pt-12 md:pt-16">
        <div className="container-site">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[3px]">
            <Image src={article.photo.src} alt={article.photo.alt} fill priority sizes="(min-width: 1280px) 1216px, 100vw" quality={70} className="object-cover" />
          </div>
        </div>
      </div>
      <ContentLayout asideLinks={toc} className="bg-cream !pt-12">
        {children}
      </ContentLayout>
      <CtaBand />
      <RelatedLinks links={related} title="Related guides and services" />
    </>
  );
}
