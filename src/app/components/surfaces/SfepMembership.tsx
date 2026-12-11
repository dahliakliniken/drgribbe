import { useTranslations } from 'next-intl'
import Image from 'next/image'

import { A } from '../typography/A'
import { P } from '../typography/P'

/** Card footer with SFEP logo and membership link. For coral/green cards. */
export const SfepMembership = () => {
  const t = useTranslations('common.sfep')

  return (
    <footer className="mt-8 flex flex-col items-center gap-4 border-t border-white/40 pt-8 text-center sm:flex-row sm:gap-6 sm:text-left">
      <Image
        src="/images/sfep-logo.svg"
        alt={t('logoAlt')}
        width={300}
        height={279}
        className="h-15 w-auto shrink-0 invert"
        unoptimized
      />
      <P white>
        {t.rich('membership', {
          link: (chunks) => (
            <A href="https://sfep.se/" white>
              {chunks}
            </A>
          )
        })}
      </P>
    </footer>
  )
}
