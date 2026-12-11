import classNames from 'classnames'
import { ExternalLink } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { forwardRef } from 'react'

type AProps = {
  children: React.ReactNode
  href: string
  className?: string
  white?: boolean
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
  buttonStyle?: boolean
  inverted?: boolean
  small?: boolean
  overlay?: boolean
}

const isExternalHref = (href: string) => /^(https?:)?\/\//i.test(href)

const ExternalIndicator = () => {
  const t = useTranslations('common')

  return (
    <>
      {/* Word joiner + nowrap keep the arrow on the same line as the last word */}
      <span className="whitespace-nowrap">
        {'\u2060'}
        <ExternalLink
          aria-hidden="true"
          className="ml-0.5 inline size-[1em] align-[-0.1em]"
        />
      </span>
      <span className="sr-only"> {t('opensInNewTab')}</span>
    </>
  )
}

export const A = forwardRef<HTMLAnchorElement, AProps>(
  (
    {
      children,
      href,
      white,
      className,
      onClick,
      buttonStyle,
      inverted,
      small,
      overlay,
      ...props
    },
    ref
  ) => {
    const baseClass = classNames(
      'transition-colors duration-300 font-josefin-sans font-light leading-tight tracking-[0.06em]',
      {
        'text-base': small,
        'text-lg': !small
      }
    )
    const buttonClass = classNames('rounded-xl bg-transparent', {
      'border-black text-black hover:border-gold hover:text-gold': inverted,
      'border-white text-white hover:border-beige hover:text-beige': !inverted,
      'border-2 p-2': small,
      'border-2 px-16 py-5': !small
    })
    const linkClass = classNames(
      'hover:underline underline underline-offset-3',
      {
        'text-white': white,
        'text-black hover:text-gold': !white
      }
    )
    const overlayClass =
      'after:content-[""] after:block after:absolute after:top-0 after:left-0 after:bottom-0 after:right-0'
    const combinedClass = classNames(baseClass, className, {
      [buttonClass]: buttonStyle,
      [linkClass]: !buttonStyle,
      [overlayClass]: overlay
    })

    if (isExternalHref(href)) {
      return (
        <a
          href={href}
          className={combinedClass}
          ref={ref}
          onClick={onClick}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
          <ExternalIndicator />
        </a>
      )
    }

    return (
      <Link
        href={href}
        className={combinedClass}
        ref={ref}
        onClick={onClick}
        {...props}
      >
        {children}
      </Link>
    )
  }
)

A.displayName = 'A'
