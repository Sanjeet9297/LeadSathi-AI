import Link from "next/link";
import { ArrowRight, CalendarClock, CircleCheck, Handshake, Layers3, UsersRound } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { EmptyState } from "@/components/ui/empty-state";

export default function OverviewPage() {
  return <>
    <div className="page-heading"><div><div className="eyebrow">WORKSPACE OVERVIEW</div>
      <h1>Dashboard</h1><p>Your sales workspace at a glance.</p></div></div>
    <section className="welcome-banner">
      <div className="banner-copy"><span className="banner-tag"><span /> FOUNDATION PREVIEW</span>
        <h2>Welcome to LeadSathi</h2>
        <p>Your workspace for organizing leads and keeping sales conversations moving.</p>
        <Link className="banner-link" href="/leads">Explore leads <ArrowRight size={16} /></Link>
      </div>
      <div className="banner-art" aria-hidden><div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="orbit orbit-three" /><div className="art-center"><Layers3 size={38} /></div>
        <span className="art-dot dot-one" /><span className="art-dot dot-two" /><span className="art-dot dot-three" /></div>
    </section>
    <section className="section"><div className="section-heading"><div><h2>Workspace metrics</h2><p>Key numbers for your sales activity.</p></div></div>
      <div className="metrics">
        <MetricCard title="Total leads" icon={UsersRound} detail="All workspace leads" />
        <MetricCard title="Qualified leads" icon={CircleCheck} detail="Ready for the next step" />
        <MetricCard title="Won leads" icon={Handshake} detail="Successful opportunities" />
        <MetricCard title="Follow-ups" icon={CalendarClock} detail="Upcoming activities" />
      </div>
    </section>
    <section className="panel section"><div className="panel-heading"><div><h2>Recent leads</h2><p>Latest activity in your workspace.</p></div>
      <Link href="/leads" className="text-link">View leads <ArrowRight size={15} /></Link></div>
      <EmptyState icon={UsersRound} title="Your lead activity will appear here">
        Connect your workspace database and sign-in before using live records.
      </EmptyState>
    </section>
  </>;
}
