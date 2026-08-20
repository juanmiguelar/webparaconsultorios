import type { SVGProps } from "react";

/**
 * A small, deliberately minimal set of functional icons (navigation, share,
 * WhatsApp, LinkedIn). These replace lucide-react, which was being used as
 * the site's primary visual language (a feature-icon grid on every
 * section) rather than for narrow functional purposes.
 */

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M17.47 14.38c-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.18.27-.72.9-.88 1.08-.16.18-.32.2-.6.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.13-.56.14-.14.32-.36.48-.54.16-.18.21-.31.32-.52.11-.2.05-.38-.03-.52-.09-.14-.6-1.44-.82-1.97-.22-.53-.44-.46-.62-.47-.16-.01-.35-.01-.53-.01-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.28 0 1.35.98 2.65 1.12 2.83.14.18 1.9 2.9 4.64 3.95 2.74 1.05 2.74.7 3.23.66.5-.05 1.64-.67 1.87-1.32.23-.65.23-1.2.16-1.32-.07-.11-.25-.18-.53-.32z" />
      <path d="M12.02 2.5c-5.24 0-9.5 4.24-9.5 9.46 0 1.87.55 3.61 1.5 5.08l-1.4 4.46 4.6-1.47a9.53 9.53 0 0 0 4.8 1.31c5.24 0 9.5-4.24 9.5-9.46s-4.26-9.38-9.5-9.38zm0 17.13a7.6 7.6 0 0 1-4.03-1.16l-.29-.18-3.1.99.99-3.05-.2-.31a7.62 7.62 0 0 1-1.24-4.16c0-4.24 3.45-7.68 7.72-7.68 4.28 0 7.72 3.44 7.72 7.68 0 4.24-3.45 7.68-7.72 7.68z" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

export function ShareIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6 12v6.5c0 .55.45 1 1 1h10c.55 0 1-.45 1-1V12M12 3v11M8 6.5 12 3l4 3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M5 12.5 9.5 17 19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
