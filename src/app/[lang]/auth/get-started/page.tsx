import { getTranslations } from "next-intl/server";
import { P, Title } from "@/shared/components";
import { GoogleOauth } from "@/modules/auth/components";

export default async function GetStarted() {
  const t = await getTranslations("get-started");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <Title>{t("title")}</Title>
      <P>{t("subtitle")}</P>

      <div className="mt-10 inline-block h-fit w-full">
        <GoogleOauth />
      </div>
    </main>
  );
}
