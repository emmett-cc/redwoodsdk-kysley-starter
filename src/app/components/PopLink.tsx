import { ReactNode } from "react";
import { Link } from "./Link";

interface PopLinkProps {
  href: string;
  target?: string;
  rel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * PopLink - A Link component with target="_blank" and rel="noopener" as defaults
 * 
 * Usage:
 * ```tsx
 * <PopLink 
 *   href="/user/terms"
 *   className="text-muted no-underline hover-info"
 * >
 *   Terms of Use
 * </PopLink>
 * ```
 * 
 * Gotchas:
 * - Automatically sets target="_blank" and rel="noopener" for security
 * - Override target or rel props if different behavior is needed
 * - Use for external links that should open in a new tab/window
 */
export function PopLink({ 
  href, 
  target = "_blank", 
  rel = "noopener", 
  className="text-dark", 
  children 
}: PopLinkProps) {
  return (
    <Link 
      href={href} 
      target={target} 
      rel={rel} 
      className={className}
    >
      {children}
    </Link>
  );
}