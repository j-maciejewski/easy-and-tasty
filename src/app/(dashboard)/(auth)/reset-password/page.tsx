import { NewPasswordForm } from "@/components/auth_forms/NewPasswordForm";
import { ResetPasswordForm } from "@/components/auth_forms/ResetPasswordForm";

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ({ searchParams }: ResetPasswordPageProps) {
  const { token } = await searchParams;

  return token ? (
    <NewPasswordForm token={token} />
  ) : (
    <ResetPasswordForm type="page" />
  );
}
