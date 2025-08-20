import LoginButton from "@/components/auth/login-button";
import { Button } from "@/components/ui/button";
import React from "react";

const page = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-sky-500">
      <div className="space-y-5 text-center">
        <h1 className="text-6xl font-semibold text-white drop-shadow-md">
          Auth
        </h1>
        <p className="text-white text-lg">A simple authentication service</p>
        <div>
          <LoginButton>
            <Button className="" size={"lg"}>
              Sign in
            </Button>
          </LoginButton>
        </div>
      </div>
    </div>
  );
};

export default page;
