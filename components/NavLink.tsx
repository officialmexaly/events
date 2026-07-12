"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLinkRenderProps = { isActive: boolean };

type NavLinkProps = Omit<
React.ComponentProps<typeof Link>,
'href' | 'className'> &
{
  to: string;
  end?: boolean;
  className?: string | ((state: NavLinkRenderProps) => string);
  children?: React.ReactNode;
};

/**
 * Small client-side stand-in for react-router-dom's <NavLink>, built on top
 * of next/link + usePathname(). Supports both the plain-string className
 * form and the `({ isActive }) => string` function form used across the
 * public site shell and the admin workspace shell.
 */
export function NavLink({ to, end, className, children, ...rest }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = end ?
  pathname === to :
  pathname === to || pathname.startsWith(`${to}/`);
  const resolvedClassName =
  typeof className === 'function' ? className({ isActive }) : className;
  return (
    <Link href={to} className={resolvedClassName} {...rest}>
      {children}
    </Link>);

}
