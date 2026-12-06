import { DesktopHeader } from "./DesktopHeader";
import { MobileHeader } from "./MobileHeader";

interface HeaderProps {
  navigation: HeaderNavigation;
}

// Both variants are server-rendered and toggled with CSS. Picking one with a
// JS media query rendered the desktop header on the server and then swapped
// it out after hydration on phones, re-rendering the whole header.
export const Header = ({ navigation }: HeaderProps) => (
  <>
    <div className="hidden md:contents">
      <DesktopHeader navigation={navigation} />
    </div>
    <div className="contents md:hidden">
      <MobileHeader navigation={navigation} />
    </div>
  </>
);
