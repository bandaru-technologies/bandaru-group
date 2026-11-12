// layout/LanguageSwitcher.tsx
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { locales, Locale } from '@/lib/i18n/config';
import { useState } from 'react';

type Props = {
  currentLocale: Locale;
  langmsg: String;
};

export default function LanguageSwitcher({
  currentLocale, langmsg,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [showPopup, setShowPopup] = useState(false);

  function changeLanguage(newLocale: Locale) {
    const segments = pathname.split('/');
    // console.log('currentLocale is :: ', currentLocale);
    // console.log('newLocale recieved is :: ', newLocale);

    // pathname begins with "/"
    // segments[1] is the current locale
    segments[1] = newLocale;

    const newPathname = segments.join('/');

    console.log('final url is :: ', newPathname);
    router.push(newPathname);
  }

  return (
    <div
      style={{position:'relative'}}
      onMouseEnter={() => setShowPopup(true)}
      onMouseLeave={() => setShowPopup(false)}
    >
      <select
        id='langSwitcher'
        value={currentLocale}
        onChange={(event) =>
          changeLanguage(event.target.value as Locale)
        }
        aria-label="Language"
      >
        {locales.map((locale) => (
          <option
            key={locale}
            value={locale}
          >
            {locale.toUpperCase()}
          </option>
        ))}
      </select>
       {showPopup && (
        <div
          id='langPop'
          style={{
            position: 'absolute',
            top: 'calc(100% - 26px)',
            right: '-20%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
          }}
        >
          <span>{langmsg}</span>
        </div>
      )}
    </div>
  );
}
