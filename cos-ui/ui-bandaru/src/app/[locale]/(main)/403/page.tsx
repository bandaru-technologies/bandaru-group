import Link from "next/link";

// Import your TypeScript translation files
import { getDictionary } from "@/lib/i18n/getDictionaries";
import styles from "./forbidden.module.css";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ForbiddenPage({ params }: Props) {
  const { locale } = await params;

  // Select the translation or fallback to en
  const dictionary = await getDictionary(locale);

  // Adjust data keys
  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.heading}>{dictionary.forbidden?.title}</h1>
        <p className={styles.text}>{dictionary.forbidden?.message}</p>
        <Link href={`/${locale}/dashboard`} className={styles.link}>
          {dictionary.forbidden?.backToDashboard}
        </Link>
      </div>
    </main>
  );
}
