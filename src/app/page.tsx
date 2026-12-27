import { cookies } from "next/headers";
import { Portfolio } from "@/components/portfolio";
import { STORAGE_KEYS, type Lang } from "@/data/portfolio";

export default async function Page() {
  const cookieLang = (await cookies()).get(STORAGE_KEYS.language)?.value;
  const initialLang: Lang = cookieLang === "en" ? "en" : "id";

  return <Portfolio initialLang={initialLang} />;
}
