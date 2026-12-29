import Link from "next/link";
import { mainNavigation } from "@/lib/navigation";

export default function HomePage() {
  return (
    <>
      <header className="topline">
        <div>
          <div className="eyebrow">PERSONAL DASHBOARD</div>
          <h1 className="page-title">HOME</h1>
        </div>
        <div className="date-label">MY UNIVERSE</div>
      </header>

      <section className="welcome">
        <div className="eyebrow">A PLACE FOR EVERYTHING THAT MAKES YOU</div>
        <h2 className="page-title" style={{ fontSize: "clamp(23px, 3vw, 32px)" }}>
          Your universe, in one place.
        </h2>
        <p>
          Collect what matters, organize your days, explore your interests,
          and bring your ideas to life.
        </p>
      </section>

      <section aria-labelledby="modules-heading">
        <h2 className="section-heading" id="modules-heading">YOUR WORKSPACE</h2>
        <div className="module-grid">
          {mainNavigation.map((item, index) => (
            <Link className="module-card" href={item.href} key={item.href}>
              <span className="module-index" style={{ "--module-color": item.color } as React.CSSProperties}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2>{item.label}</h2>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="today-panel" aria-labelledby="today-heading">
        <h2 className="section-heading" id="today-heading">TODAY</h2>
        <p>Your daily overview will appear here as Calendar, Tasks, and Habits are implemented.</p>
      </section>
    </>
  );
}
