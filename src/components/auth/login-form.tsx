import { CardWrapepr } from "./card-wrapper";

export const LoginForm = () => {
  return (
    <CardWrapepr
      headerLabel="Welcome Back"
      backButtonLabel="Don't have an account?"
      showSocial={true}
      backButtonHref="/auth/register"
    >
      Login Form
    </CardWrapepr>
  );
};
