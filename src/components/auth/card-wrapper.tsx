"use client";

import { ReactNode } from "react";
import { Card, CardContent } from "../ui/card";
import { Header } from "./header";

interface CardWrapperProps {
  children: ReactNode;
  headerLabel: string;
  backButtonLabel: string;
  backButtonHref: string;
  showSocial?: boolean;
}

export const CardWrapepr = ({
  children,
  headerLabel,
  backButtonLabel,
  backButtonHref,
  showSocial,
}: CardWrapperProps) => {
  return (
    <Card className="w-[400px] shadow-md">
      <Header label={headerLabel} />
      <CardContent> {children}</CardContent>
    </Card>
  );
};
