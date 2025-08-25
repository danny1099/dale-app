import type { LangEn } from "@/lib/i18n/core/routing";

declare global {
  interface IntlMessages extends LangEn {}
  type Message = keyof IntlMessages["messages"];
  type Validation = keyof IntlMessages["validation"];
}
