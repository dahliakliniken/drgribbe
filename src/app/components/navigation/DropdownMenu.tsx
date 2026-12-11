'use client'

import cn from 'classnames'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { BUSINESS_PHONE_HREF } from '@/data/businessData'
import { useFocusTrap } from '@/hooks/useFocusTrap'

import { ChevronIcon } from '../icons/ChevronIcon'
import { ButtonWithIcon } from '../inputs/ButtonWithIcon'
import { HamburgerButton } from '../inputs/HamburgerButton'
import { SocialMediaLinks } from '../surfaces/SocialMediaLinks'
import { A } from '../typography/A'
import { useLinksData } from './useLinksData'

type Link = { text: string; href: string; id: string }

type LinkProps = Array<Link & { subLinks?: Link[] }>

export const DropdownMenu: React.FC = () => {
  const tCommon = useTranslations('common')
  const tContact = useTranslations('contact')
  const [isOpen, setIsOpen] = useState(false)
  const [activeLink, setActiveLink] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [mainLinks] = useLinksData()

  useFocusTrap(isOpen, menuRef)

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  const toggleMenu = () => {
    setIsOpen((prev) => !prev)
    setActiveLink(null)
  }

  const handleClickOutside = (e: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
      setIsOpen(false)
    }
  }

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
      buttonRef.current?.focus()
      document.body.classList.add('lg:overflow-hidden')
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('lg:overflow-hidden')
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('lg:overflow-hidden')
    }
  }, [isOpen])

  const handleClickOnMenuLink = (id: string, hasSubLinks: boolean) => {
    if (window.innerWidth >= 1024 && hasSubLinks) {
      setActiveLink((prev) => (prev === id ? null : id))
    } else {
      setIsOpen(false)
    }
  }

  const renderLinks = (links: LinkProps) => {
    return links.map(({ text, href, id, subLinks }) => {
      return (
        <li key={id} className="relative">
          <Link
            href={href}
            className={cn('hover:text-gold transition-colors duration-300', {
              'text-gold': activeLink === id,
              "lg:before:absolute lg:before:-top-px lg:before:-left-3 lg:before:content-['_«']":
                !!subLinks
            })}
            onClick={(e) => {
              if (window.innerWidth >= 1024 && subLinks) {
                e.preventDefault()
                handleClickOnMenuLink(id, !!subLinks)
              } else {
                handleClickOnMenuLink(id, !!subLinks)
              }
            }}
            tabIndex={isOpen ? 0 : -1}
          >
            {text}
          </Link>
          {subLinks && (
            <ul
              className={cn(
                'absolute top-0 hidden flex-col gap-5 font-normal text-white transition-all duration-300 ease-in-out lg:flex',
                {
                  'pointer-events-auto -translate-x-48 opacity-100':
                    activeLink === id
                },
                {
                  'pointer-events-none -translate-x-44 opacity-0':
                    activeLink !== id
                }
              )}
            >
              {subLinks.map(({ text, href, id: subLinkId }) => (
                <li key={subLinkId} className="relative font-light">
                  <Link
                    href={href}
                    className={'transition-colors duration-300 hover:text-gold'}
                    tabIndex={activeLink === id ? 0 : -1}
                    onClick={() => setIsOpen(false)}
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      )
    })
  }

  return (
    <div
      className="relative z-50 flex items-center gap-1 font-light md:top-1"
      ref={menuRef}
    >
      <HamburgerButton
        onClick={toggleMenu}
        ref={buttonRef}
        label={isOpen ? tCommon('closeMenu') : tCommon('openMenu')}
        aria-haspopup="true"
        aria-expanded={isOpen}
        isOpen={isOpen}
      />

      <div
        className={cn(
          '-right-gapSpace bg-custom-gradient pl-gapSpace before:bg-card-pattern absolute bottom-[60px] z-50 flex w-64 flex-col rounded-[16px_0px_0px_0px] p-4 pt-4 transition-all duration-300 ease-in-out before:absolute before:top-0 before:left-0 before:z-[-1] before:h-full before:w-full before:[background-size:500%] before:bg-[20%_20%] before:opacity-20 lg:fixed lg:inset-0 lg:top-20 lg:bottom-0 lg:flex lg:w-full lg:flex-row lg:rounded-none lg:bg-white lg:bg-none lg:p-0 lg:duration-500 lg:before:bg-none',
          {
            'pointer-events-auto translate-y-0 opacity-100': isOpen,
            'pointer-events-none translate-y-2 opacity-0 lg:translate-y-0':
              !isOpen
          }
        )}
        aria-hidden={!isOpen}
      >
        <div className="hidden before:pointer-events-none lg:flex lg:w-2/3 lg:bg-custom-dark lg:before:absolute lg:before:h-full lg:before:w-full lg:before:bg-card-pattern lg:before:[background-size:110%] lg:before:bg-[20%_20%] lg:before:opacity-5">
          <div className="flex flex-col p-gapSpace font-light text-white">
            <p className="mb-2 text-lg font-light text-white">
              {tContact('contactUs')}
            </p>
            <span>
              {tContact.rich('email', {
                email: (chunks) => (
                  <a
                    href="mailto:info@dahliakliniken.se"
                    tabIndex={isOpen ? 0 : -1}
                  >
                    {chunks}
                  </a>
                )
              })}
            </span>
            <span>
              {tContact.rich('phone', {
                phone: (chunks) => (
                  <a href={BUSINESS_PHONE_HREF} tabIndex={isOpen ? 0 : -1}>
                    {chunks}
                  </a>
                )
              })}
            </span>
            <p className="mt-2 mb-2 text-lg font-light text-white">
              {tContact('socialMedia')}
            </p>
            <SocialMediaLinks />
          </div>
        </div>

        <ButtonWithIcon
          className="self-end lg:hidden"
          onClick={() => setIsOpen(false)}
          icon={<ChevronIcon />}
          label={tCommon('closeMenu')}
        />
        <div className="lg:relative lg:flex-1 lg:bg-custom-gradient-desktop">
          <ul className="mb-gapSpace flex w-full flex-col gap-5 font-light lg:m-gapSpace lg:ml-gapSpaceL">
            {renderLinks(mainLinks)}
          </ul>
          <A
            inverted
            small
            href="/boka"
            buttonStyle
            className="rounded-lg text-center lg:m-gapSpace lg:ml-gapSpaceL"
            onClick={() => setIsOpen(false)}
          >
            {tCommon('bookTimeAndConsultation')}
          </A>
        </div>
      </div>
    </div>
  )
}
