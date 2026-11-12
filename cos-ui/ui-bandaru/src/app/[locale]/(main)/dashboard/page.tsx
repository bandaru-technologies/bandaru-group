// app/dashboard/page.tsx
// import { getDictionary } from '@/lib/i18n/getDictionary';
import { getDictionary } from '@/lib/i18n/getDictionaries';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function DashboardPage({
  params,
}: Props) {
  const { locale } = await params;

  const dictionary = await getDictionary(locale);

  return (
    <section>
      <h1>{dictionary.common.dashboard}</h1>

      <p>
        Your dashboard content goes here.
      </p>
    </section>
  );
}
