import { getPrivateRoute } from "@/config/routes";
import { Button } from "@/shared/components";
import { signIn } from "next-auth/react";

export const FormOauth = () => {
  const onboardingPath = getPrivateRoute({ route: "OVERVIEW" });

  return (
    <div className="flex h-fit w-full flex-col items-center gap-y-3 py-2">
      <Button
        icon="google"
        variant="accent"
        place="start"
        className="w-full cursor-pointer"
        onClick={() =>
          signIn("google", {
            redirectTo: onboardingPath,
          })
        }
      >
        Google
      </Button>
    </div>
  );
};
