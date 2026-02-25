import { Menu, Search } from 'lucide-react';
import { Button } from './ui/button';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from './ui/navigation-menu';
import { Sheet, SheetTrigger, SheetContent } from './ui/sheet';

export function Header() {
  return (
    <header className="bg-[#3a5a6a] border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center">
                <svg className="w-10 h-10 text-white" viewBox="0 0 40 40" fill="currentColor">
                  <path d="M20 5 L35 15 L35 25 L20 35 L5 25 L5 15 Z" opacity="0.8" />
                  <path d="M20 10 L30 17 L30 23 L20 30 L10 23 L10 17 Z" />
                </svg>
                <span className="ml-3 text-white text-xl font-light tracking-wide">
                  izimbiwa<span className="font-normal">MINING</span>
                </span>
              </div>
            </div>
            <nav className="hidden md:ml-12 md:flex md:space-x-1">
              <NavigationMenu viewport={false}>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:bg-[#2c4f5e]">
                      ABOUT
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-[#3a5a6a] text-white">
                      <ul className="grid gap-1 p-2 w-56">
                        <li>
                          <NavigationMenuLink asChild>
                            <a
                              href="#about"
                              className="block px-3 py-2 rounded text-sm hover:bg-[#2c4f5e]"
                            >
                              Company overview
                            </a>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:bg-[#2c4f5e]">
                      OUR PORTFOLIO
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-[#3a5a6a] text-white">
                      <ul className="grid gap-1 p-2 w-56">
                        <li>
                          <NavigationMenuLink asChild>
                            <a
                              href="#portfolio"
                              className="block px-3 py-2 rounded text-sm hover:bg-[#2c4f5e]"
                            >
                              Assets & operations
                            </a>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:bg-[#2c4f5e]">
                      INVESTOR
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-[#3a5a6a] text-white">
                      <ul className="grid gap-1 p-2 w-56">
                        <li>
                          <NavigationMenuLink asChild>
                            <a
                              href="#investor"
                              className="block px-3 py-2 rounded text-sm hover:bg-[#2c4f5e]"
                            >
                              Investor center
                            </a>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <a
                        href="#newsroom"
                        className="text-white hover:bg-[#2c4f5e] px-4 py-2 text-sm font-medium rounded-md"
                      >
                        NEWSROOM
                      </a>
                    </NavigationMenuLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <a
                        href="#sustainability"
                        className="text-white hover:bg-[#2c4f5e] px-4 py-2 text-sm font-medium rounded-md"
                      >
                        SUSTAINABILITY
                      </a>
                    </NavigationMenuLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:bg-[#2c4f5e]">
                      CONTACT
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-[#3a5a6a] text-white">
                      <ul className="grid gap-1 p-2 w-56">
                        <li>
                          <NavigationMenuLink asChild>
                            <a
                              href="#contact"
                              className="block px-3 py-2 rounded text-sm hover:bg-[#2c4f5e]"
                            >
                              Contact form
                            </a>
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </nav>
          </div>
          <div className="hidden md:flex items-center">
            <Button variant="ghost" size="sm" className="text-white hover:bg-[#2c4f5e]">
              <Search className="h-5 w-5" />
            </Button>
          </div>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="mt-16 space-y-2 px-4">
                  <a
                    href="#about"
                    className="block text-gray-900 py-2 text-base font-medium"
                  >
                    About
                  </a>
                  <a
                    href="#portfolio"
                    className="block text-gray-900 py-2 text-base font-medium"
                  >
                    Our Portfolio
                  </a>
                  <a
                    href="#investor"
                    className="block text-gray-900 py-2 text-base font-medium"
                  >
                    Investor
                  </a>
                  <a
                    href="#newsroom"
                    className="block text-gray-900 py-2 text-base font-medium"
                  >
                    Newsroom
                  </a>
                  <a
                    href="#sustainability"
                    className="block text-gray-900 py-2 text-base font-medium"
                  >
                    Sustainability
                  </a>
                  <a
                    href="#contact"
                    className="block text-gray-900 py-2 text-base font-medium"
                  >
                    Contact
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}