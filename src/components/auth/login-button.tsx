"use client";
import { useRouter } from "next/navigation";
import React, { ReactNode } from "react";
import { LoginForm } from "./login-form";

interface LoginButtonProps {
  children: ReactNode;
  mode?: "modal" | "redirect";
  asChild?: boolean;
}

const LoginButton = ({
  children,
  mode = "redirect",
  asChild,
}: LoginButtonProps) => {
  const router = useRouter();
  const onClick = () => {
    router.push("/auth/login");
  };
  if (mode === "modal") {
    return <LoginForm />;
  }
  return <span onClick={onClick}>{children}</span>;
};

export default LoginButton;
