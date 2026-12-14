/** The text inside every .btn: the CSS uses data-t for the hover roll effect. */
export function BtnLabel({ children }: { children: string }) {
  return <span data-t={children}>{children}</span>;
}
