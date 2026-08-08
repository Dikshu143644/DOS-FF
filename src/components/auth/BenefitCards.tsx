import { Accordion } from "@/components/ui/Accordion";

const benefits = [
  {
    id: "password",
    title: "Password handling",
    content: "DOS Arena never stores your login password directly."
  },
  {
    id: "guardian",
    title: "Guardian consent",
    content: "Guardian review can be requested for eligible player accounts before tournament entry."
  },
  {
    id: "uid",
    title: "UID verification",
    content: "Preferred games and UIDs are verified before match-room access is released."
  }
];

export function BenefitCards() {
  return (
    <>
      <div className="hidden grid-cols-3 gap-3 md:grid">
        {benefits.map((benefit) => (
          <div className="rounded-card border border-[var(--border-soft)] bg-white p-4" key={benefit.id}>
            <p className="text-sm font-extrabold text-textPrimary">{benefit.title}</p>
            <p className="mt-2 text-xs leading-5 text-textSecondary">{benefit.content}</p>
          </div>
        ))}
      </div>
      <Accordion className="md:hidden" defaultOpenId="password" items={benefits} />
    </>
  );
}
