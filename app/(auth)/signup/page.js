import PageContainer from "@/components/layout/PageContainer";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <PageContainer className="flex flex-1 flex-col items-center justify-center py-12">
      <SignupForm />
    </PageContainer>
  );
}
