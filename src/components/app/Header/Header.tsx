import { DesktopHeader } from "./DesktopHeader";
import { MobileHeader } from "./MobileHeader";

// Both variants are server-rendered and toggled with CSS: picking one with a JS media query
// would swap and re-render the whole header after hydration on phones.
export const Header = ({ navigation }: { navigation: HeaderNavigation }) => (
  <>
    <div className="hidden md:contents">
      <DesktopHeader navigation={navigation} />
    </div>
    <div className="contents md:hidden">
      <MobileHeader navigation={navigation} />
    </div>
  </>
);
