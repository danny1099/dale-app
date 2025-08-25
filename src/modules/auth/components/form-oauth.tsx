"use client";
import { signIn } from "next-auth/react";
import { getPrivateRoute } from "@/config/routes";
import { Button } from "@/shared/components";

export const GoogleOauth = () => {
  const redirectTo = getPrivateRoute({ route: "OVERVIEW" });

  return (
    <div className="flex h-fit w-full flex-col items-center gap-y-3 py-2">
      <Button
        icon="google"
        variant="gradient"
        place="start"
        className="w-72 cursor-pointer"
        onClick={() => signIn("google", { redirectTo })}
      >
        Google
      </Button>
    </div>
  );
};
