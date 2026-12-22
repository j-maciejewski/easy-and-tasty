/** Whether `pathname` is `href` or a page under it ("/a/b" isn't under "/a/bc") */
export const isActivePath = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);
