import { ReactNode } from "react";

interface LinkProps {
  href: string;
  target?: string;
  rel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Link - A generic site styled reusable link component
 * 
 * Usage:
 * ```tsx
 * <Link 
 *   href="/user/terms"
 *   target="_blank"
 *   rel="noopener"
 * >
 *   Terms of Use
 * </Link>
 * ```
 * 
 * Gotchas:
 * - Always provide href prop for proper link functionality
 * - Use target="_blank" with rel="noopener" for external links
 */
export function Link({ 
  href, 
  target, 
  rel, 
  className = "", 
  children 
}: LinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={`text-muted no-underline hover-info no-underline ml-1 mr-1 ${className}`}
    >
      {children}
    </a>
  );
}