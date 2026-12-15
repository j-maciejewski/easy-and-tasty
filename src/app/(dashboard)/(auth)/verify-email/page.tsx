import { VerifyEmailForm } from "@/components/auth_forms";

interface VerifyEmailPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ({ searchParams }: VerifyEmailPageProps) {
  const { token } = await searchParams;

  return <VerifyEmailForm token={token} />;
}
