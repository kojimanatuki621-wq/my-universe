import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { mainNavigation } from "@/lib/navigation";

const sections = Object.fromEntries(
  mainNavigation.filter((item) => item.href !== "/").map((item) => [item.href.slice(1), item])
);

export function generateStaticParams() {
  return [...Object.keys(sections), "settings"].map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const item = sections[section];
  return { title: item?.label ?? (section === "settings" ? "SETTINGS" : "Not found") };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = sections[section];

  if (!item && section !== "settings") notFound();

  const label = item?.label ?? "SETTINGS";
  const description = item?.description ?? "Application preferences and controls";

  return (
    <>
      <header className="topline">
        <div>
          <div className="eyebrow">MY UNIVERSE / WORKSPACE</div>
          <h1 className="page-title">{label}</h1>
        </div>
      </header>
      <section className="section-placeholder">
        <div className="eyebrow">FOUNDATION IN PROGRESS</div>
        <h2 style={{ fontFamily: "Georgia, serif", fontWeight: 400 }}>{description}</h2>
        <p>
          This space is reserved for the {label} experience. Its detailed features
          will be added in the implementation phases without reducing the approved
          product specification.
        </p>
      </section>
    </>
  );
}
