import { getTranslations } from "next-intl/server";
import { P, Title } from "@/shared/components";
import { tryCatch } from "@/shared/utils";
import { trpc } from "@/trpc/server";

export default async function Home() {
  const t = await getTranslations("home");
  const { data } = await tryCatch(trpc.health());

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <Title>{t("title")}</Title>
      <P>
        {t("subtitle")} | {data}
      </P>
    </main>
  );
}
