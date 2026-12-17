import { NewPasswordForm, ResetPasswordForm } from "@/components/auth_forms";

export default async function ({ searchParams }: PageProps<"/reset-password">) {
  const { token } = await searchParams;

  return typeof token === "string" && token ? (
    <NewPasswordForm token={token} />
  ) : (
    <ResetPasswordForm type="page" />
  );
}
