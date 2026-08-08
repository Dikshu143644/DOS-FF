import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { BenefitCards } from "@/components/auth/BenefitCards";
import { EmailLoginForm } from "@/components/auth/EmailLoginForm";
import { OnboardingStepper } from "@/components/auth/OnboardingStepper";
import { ProviderButtons } from "@/components/auth/ProviderButtons";
import { SecurityChecklist } from "@/components/auth/SecurityChecklist";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Login"
};

export default function AuthPage() {
  return (
    <div className="pt-28">
      <PageContainer className="grid gap-6 lg:grid-cols-[1fr_0.88fr] lg:items-stretch">
        <AuthBrandPanel />
        <Card className="p-5 md:p-8">
          <OnboardingStepper />
          <div className="mt-8">
            <p className="text-sm font-extrabold uppercase text-textMuted">Step 1</p>
            <h1 className="section-heading mt-2 text-4xl">Login to DOS Arena</h1>
            <p className="mt-3 text-sm leading-6 text-textSecondary">
              Use OIDC secure login or continue with email verification to start profile setup.
            </p>
          </div>
          <div className="mt-8">
            <ProviderButtons />
          </div>
          <div className="my-6 flex items-center gap-3 text-xs font-extrabold uppercase text-textMuted">
            <span className="h-px flex-1 bg-slate-200" />
            Or
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <EmailLoginForm />
          <p className="mt-4 rounded-card bg-accentSoft p-4 text-sm font-bold text-textPrimary">
            DOS Arena never stores your login password directly.
          </p>
          <div className="mt-6">
            <SecurityChecklist />
          </div>
          <div className="mt-6">
            <BenefitCards />
          </div>
        </Card>
      </PageContainer>
    </div>
  );
}
