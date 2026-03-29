import { Suspense } from "react";
import PageContainer from "@/components/layout/PageContainer";
import LoginForm from "@/components/auth/LoginForm";

function LoginFormFallback() {
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm text-slate-500">Loading…</p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <PageContainer className="flex flex-1 flex-col items-center justify-center py-12">
      <Suspense fallback={<LoginFormFallback />}>
        <LoginForm />
      </Suspense>
    </PageContainer>
  );
}
