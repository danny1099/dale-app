"use client";
import { useLocale, useTranslations } from "next-intl";
import { type Locale, routing, usePathname, useRouter } from "@/lib/i18n/core/routing";
import { DropdownMenu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/shared/components";
import { Button } from "@/shared/components";
import { Language } from "@/shared/types/lang";

export const LangToggle = () => {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  /* get all locales available */
  const t = useTranslations("lang");
  const { locales } = routing;

  const getConfigLocales = () => {
    const langs: Language[] = [];

    locales.map((lang: Locale) => {
      langs.push({
        locale: lang,
        name: t(`${lang}.locale`),
        description: t(`${lang}.description`),
        flag: `/images/img-flag-${lang}.png`,
      });
    });
    return langs;
  };

  return (
    <DropdownMenu>
      <MenuTrigger asChild>
        <Button variant="ghost" size="icon" icon="translate" />
      </MenuTrigger>

      <MenuContent>
        <MenuRadioGroup
          value={currentLocale}
          onValueChange={(newLang: string) => router.push(pathname, { locale: newLang, scroll: false })}
        >
          {getConfigLocales().map(({ locale, name, description }) => {
            return (
              <MenuRadioItem key={locale} value={locale} indicator="check">
                <div className="flex flex-row items-center gap-2 text-xs">
                  <img
                    src={`/images/img-flag-${locale}.png`}
                    alt="Flag of locale selected"
                    className="h-4 w-4"
                    loading="lazy"
                  />
                  <div className="text-foreground flex flex-col justify-center text-xs">
                    <span className="text-2xs font-medium uppercase">{name}</span>
                    <p className="text-2xs text-muted-foreground">{description}</p>
                  </div>
                </div>
              </MenuRadioItem>
            );
          })}
        </MenuRadioGroup>
      </MenuContent>
    </DropdownMenu>
  );
};
