import Link from "next/link";

interface NavigationLinkProps {
  navigationTitle: string;
  navigationLink: string;
  "aria-label"?: string;
  /** @deprecated kept for backwards compatibility; has no effect */
  transform?: boolean;
}

const NavigationLink = ({
  navigationTitle,
  navigationLink,
  "aria-label": ariaLabel,
}: NavigationLinkProps) => {
  return (
    <Link
      href={navigationLink}
      className='group relative inline-flex items-center gap-2 px-5 py-2.5 border border-gray-900 hover:border-primary rounded-full overflow-hidden transition-colors duration-300'
      aria-label={ariaLabel || navigationTitle}
    >
      {/* Background blob */}
      <span className='absolute inset-0 bg-primary scale-0 group-hover:scale-100 rounded-full transition-transform duration-300 ease-out origin-right' />

      {/* Text */}
      <span className='relative text-sm font-medium text-secondary uppercase tracking-wider group-hover:tracking-widest transition-all duration-300 ease-out'>
        {navigationTitle}
      </span>

      {/* Arrow icon */}
      <span className='relative flex items-center justify-center w-4 h-4'>
        <svg
          className='w-4 h-4 text-secondary transition-all duration-300 ease-out'
          width='13'
          height='12'
          viewBox='0 0 13 12'
          fill='rgb(var(--color-button-text))'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path d='M7.42514 12C7.42574 10.7242 7.67208 9.49975 8.22756 8.34162C8.546 7.67794 8.9753 7.09327 9.54399 6.61238C9.56562 6.5941 9.59386 6.5829 9.61909 6.56845C9.61218 6.55607 9.60497 6.54369 9.59806 6.5313H0L0 5.47695H9.6239C7.96829 3.99597 7.49994 2.08747 7.40831 0C7.60299 0 7.77513 0 7.94727 0C8.1194 0 8.28524 0 8.45948 0C8.4751 0.262998 8.48081 0.51656 8.50634 0.768059C8.60668 1.74663 8.84792 2.68629 9.34601 3.5487C10.0478 4.76403 11.117 5.39764 12.5359 5.46693C12.6903 5.47459 12.8453 5.46958 13 5.47076V6.52953C12.9003 6.52953 12.8005 6.52717 12.7008 6.52894C11.1789 6.5543 10.0328 7.20383 9.30636 8.52472C8.71093 9.60737 8.4724 10.7773 8.4742 12H7.42514Z' />
        </svg>
      </span>
    </Link>
  );
};

export default NavigationLink;
