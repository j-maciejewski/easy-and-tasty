"use client";

import {
  Activity,
  Book,
  ChartPie,
  ChefHat,
  Earth,
  FileText,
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
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

import { LinkSpinner } from "./LinkSpinner";
import { NavUser } from "./NavUser";

interface SidebarItem {
  label: string;
  url: string;
  icon: FC;
  exact?: boolean;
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
      { label: "Media", url: Path.DASHBOARD_MEDIA, icon: Images },
      { label: "Categories", url: Path.DASHBOARD_CATEGORIES, icon: Ham },
      { label: "Cuisines", url: Path.DASHBOARD_CUISINES, icon: Earth },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Comments", url: Path.DASHBOARD_COMMENTS, icon: MessageSquare },
      { label: "Users", url: Path.DASHBOARD_USERS, icon: Users },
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
      { label: "SEO", url: Path.DASHBOARD_SEO, icon: Search },
      {
        label: "Navigation",
        url: Path.DASHBOARD_NAVIGATION,
        icon: Navigation,
      },
      {
        label: "Emails",
        url: Path.DASHBOARD_EMAILS,
        icon: Inbox,
        exact: true,
      },
      {
        label: "Templates",
        url: Path.DASHBOARD_EMAIL_TEMPLATES,
        icon: Mail,
      },
      { label: "Newsletter", url: Path.DASHBOARD_NEWSLETTER, icon: Newspaper },
      { label: "Audit log", url: Path.DASHBOARD_AUDIT, icon: ScrollText },
    ],
  },
];

const isItemActive = (pathname: string, { url, exact }: SidebarItem) =>
  exact ? pathname === url : pathname === url || pathname.startsWith(`${url}/`);

export const Sidebar = () => {
  const pathname = usePathname();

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
            <SidebarGroupLabel className="text-sidebar-foreground/55 h-7">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.label}
                      isActive={isItemActive(pathname, item)}
                      className="text-sidebar-foreground/80 data-[active=true]:bg-background data-[active=true]:ring-sidebar-border data-[active=true]:text-foreground [&>svg]:text-sidebar-foreground/50 data-[active=true]:[&>svg]:text-sidebar-primary data-[active=true]:shadow-xs data-[active=true]:ring-1"
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.label}</span>
                        <LinkSpinner className="ml-auto" />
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
