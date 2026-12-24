"use client";

import {
  Activity,
  Book,
  ChartPie,
  ChefHat,
  Earth,
  FileText,
  Flag,
  Ham,
  House,
  Images,
  Inbox,
  Mail,
  MessageSquare,
  Navigation,
  Newspaper,
  ScrollText,
  Search,
  TriangleAlert,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { FC } from "react";

import { Logo } from "@/components/app";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  Sidebar as SidebarWrapper,
} from "@/components/ui";
import { Path } from "@/config/paths";
import { isAdmin } from "@/lib/roles";

import { LinkSpinner } from "./LinkSpinner";
import { NavUser } from "./NavUser";
import { BrokenContentCount, OpenReportsCount } from "./SidebarCounts";

interface SidebarItem {
  label: string;
  url: string;
  icon: FC;
  exact?: boolean;
  adminOnly?: boolean;
  Count?: FC;
}

const groups: { label: string; items: SidebarItem[] }[] = [
  {
    label: "Overview",
    items: [
      { label: "Summary", url: Path.DASHBOARD, icon: ChartPie, exact: true },
      { label: "Tracking", url: Path.DASHBOARD_TRACKING, icon: Activity },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Recipes", url: Path.DASHBOARD_RECIPES, icon: Book },
      { label: "Articles", url: Path.DASHBOARD_ARTICLES, icon: FileText },
      { label: "Menus", url: Path.DASHBOARD_MENUS, icon: UtensilsCrossed },
      { label: "Media", url: Path.DASHBOARD_MEDIA, icon: Images },
      { label: "Categories", url: Path.DASHBOARD_CATEGORIES, icon: Ham },
      { label: "Cuisines", url: Path.DASHBOARD_CUISINES, icon: Earth },
      {
        label: "Broken content",
        url: Path.DASHBOARD_BROKEN_CONTENT,
        icon: TriangleAlert,
        Count: BrokenContentCount,
      },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Comments", url: Path.DASHBOARD_COMMENTS, icon: MessageSquare },
      {
        label: "Reports",
        url: Path.DASHBOARD_REPORTS,
        icon: Flag,
        Count: OpenReportsCount,
      },
      {
        label: "Users",
        url: Path.DASHBOARD_USERS,
        icon: Users,
        adminOnly: true,
      },
    ],
  },
  {
    label: "Site",
    items: [
      {
        label: "Home sections",
        url: Path.DASHBOARD_HOME_SECTIONS,
        icon: House,
      },
      { label: "SEO", url: Path.DASHBOARD_SEO, icon: Search, adminOnly: true },
      {
        label: "Navigation",
        url: Path.DASHBOARD_NAVIGATION,
        icon: Navigation,
        adminOnly: true,
      },
      {
        label: "Emails",
        url: Path.DASHBOARD_EMAILS,
        icon: Inbox,
        exact: true,
        adminOnly: true,
      },
      {
        label: "Templates",
        url: Path.DASHBOARD_EMAIL_TEMPLATES,
        icon: Mail,
        adminOnly: true,
      },
      {
        label: "Newsletter",
        url: Path.DASHBOARD_NEWSLETTER,
        icon: Newspaper,
        adminOnly: true,
      },
      {
        label: "Audit log",
        url: Path.DASHBOARD_AUDIT,
        icon: ScrollText,
        adminOnly: true,
      },
    ],
  },
];

const isItemActive = (pathname: string, { url, exact }: SidebarItem) =>
  exact ? pathname === url : pathname === url || pathname.startsWith(`${url}/`);

export const Sidebar = () => {
  const pathname = usePathname();
  const hasAdminAccess = isAdmin(useSession().data?.user.role);

  return (
    <SidebarWrapper>
      <SidebarHeader className="h-14 justify-center">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              tooltip="Go to site"
              className="hover:bg-transparent active:bg-transparent"
            >
              <Link href={Path.HOME}>
                <ChefHat className="text-sidebar-primary hidden group-data-[collapsible=icon]:block" />
                <Logo className="h-6! w-auto! group-data-[collapsible=icon]:hidden" />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="gap-0 pb-2">
        {groups.map((group) => (
          <SidebarGroup key={group.label} className="py-1">
            <SidebarGroupLabel className="text-muted-foreground h-7">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items
                  .filter((item) => hasAdminAccess || !item.adminOnly)
                  .map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.label}
                        isActive={isItemActive(pathname, item)}
                        className="[&>svg]:text-muted-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:[&>svg]:text-sidebar-primary-foreground data-[active=true]:font-medium"
                      >
                        <Link href={item.url}>
                          <item.icon />
                          <span>{item.label}</span>
                          <div className="ml-auto flex items-center gap-1">
                            <LinkSpinner />
                            {item.Count && <item.Count />}
                          </div>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-sidebar-border border-t">
        <NavUser />
      </SidebarFooter>
    </SidebarWrapper>
  );
};
