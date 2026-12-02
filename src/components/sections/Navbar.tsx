'use client';

import { FaShareAlt, FaSun, FaMoon, FaBars, FaTimes, FaChevronRight } from 'react-icons/fa';
import { Link, usePathname, isRtlLocale } from '@/i18n/routing';
import { useTheme } from 'next-themes';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { MEGA_MENU_ITEMS, ZIP_MENU_ITEMS } from '@/constants/data';
import { NAV_CATEGORY_KEYS, pathToToolKey } from '@/lib/tool-i18n';
import { useState, useEffect } from 'react';
import { Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react';
import { ChevronDownIcon } from 'lucide-react';
import ShareDialog from '@/components/ui/ShareDialog';
import AppLogo from '@/components/AppLogo';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';

interface MenuCategoryData {
  category: string;
  items: Array<{
    name: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
    desc?: string;
  }>;
}

const MobileMenuCategory = ({
  category,
  pathname,
  setMobileMenuOpen,
}: {
  category: MenuCategoryData;
  pathname: string;
  setMobileMenuOpen: (open: boolean) => void;
}) => {
  const navT = useTranslations('Navigation');
  const catalogT = useTranslations('ToolsCatalog');
  const [isOpen, setIsOpen] = useState(false);
  const isActiveCat = category.items.some((item) => item.path === pathname);

  useEffect(() => {
    if (isActiveCat) setIsOpen(true);
  }, [isActiveCat]);

  const catKey = NAV_CATEGORY_KEYS[category.category];
  const catLabel = catKey ? navT(catKey) : category.category;

  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between py-3 px-4 rounded-xl font-bold transition-colors text-start ${
          isActiveCat
            ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
            : 'text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50'
        }`}
      >
        <span>{catLabel}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden space-y-1 ps-4 mt-1"
          >
            {category.items.map((tool) => {
              const Icon = tool.icon;
              const isActive = pathname === tool.path;
              const toolKey = pathToToolKey(tool.path);
              const toolName = catalogT(`${toolKey}.name`);
              return (
                <li key={tool.path}>
                  <Link
                    href={tool.path}
                    className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-colors ${
                      isActive
                        ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 font-semibold'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200 font-medium'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span>{toolName}</span>
                  </Link>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const navT = useTranslations('Navigation');
  const catalogT = useTranslations('ToolsCatalog');
  const pathname = usePathname();
  const locale = useLocale();
  const isRtl = isRtlLocale(locale);
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const zipColumns = [
    [ZIP_MENU_ITEMS[0], ZIP_MENU_ITEMS[1]],
    [ZIP_MENU_ITEMS[2]],
    [ZIP_MENU_ITEMS[3]],
  ];

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) {
    return (
      <header
        suppressHydrationWarning
        className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50 transition-all duration-300"
      >
        <nav suppressHydrationWarning aria-label={navT('mainNavigation')} className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div suppressHydrationWarning className="flex h-16 sm:h-18 items-center justify-between">
            <div suppressHydrationWarning className="flex items-center gap-3">
              <div className="w-32 h-7 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
            </div>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <>
      <header
        suppressHydrationWarning
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm'
            : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200/30 dark:border-gray-700/30'
        }`}
      >
        <nav suppressHydrationWarning aria-label={navT('mainNavigation')} className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div suppressHydrationWarning className="flex h-16 sm:h-18 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5">
              <AppLogo showText={false} iconClassName="w-9 h-9 sm:w-10 sm:h-10" className="flex-shrink-0" />
              <div className="flex flex-col text-start">
                <div dir="ltr" className="font-black tracking-tight text-base sm:text-lg leading-none">
                  <span className="text-gray-900 dark:text-white">Convert</span>
                  <span className="bg-gradient-to-r from-[#4F46E5] to-[#3B82F6] bg-clip-text text-transparent">AllNow</span>
                </div>
                <p className="hidden sm:block text-[9px] text-gray-500 dark:text-gray-400 leading-tight uppercase font-bold tracking-wider mt-0.5">
                  {navT('tagline')}
                </p>
              </div>
            </Link>

            {/* Desktop Mega Menu Navigation */}
            <ul className="hidden lg:flex items-center gap-1 xl:gap-1.5 2xl:gap-2">
              {MEGA_MENU_ITEMS.map((category, index) => {
                const isActiveCat = category.items.some((item) => item.path === pathname);
                const catKey = NAV_CATEGORY_KEYS[category.category];
                const catLabel = catKey ? navT(catKey) : category.category;
                return (
                  <li key={category.category} className="relative group">
                    <button
                      type="button"
                      className={`flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-xl transition-colors font-bold text-xs xl:text-sm ${
                        isActiveCat
                          ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                          : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span>{catLabel}</span>
                      <ChevronDownIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 opacity-70" aria-hidden="true" />
                    </button>

                    {/* Hover Dropdown */}
                    <div
                      className={`absolute top-full ${
                        index >= 3 ? 'end-0' : 'start-1/2 -translate-x-1/2 rtl:translate-x-1/2'
                      } pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50`}
                    >
                      <div className="w-[min(520px,calc(100vw-2rem))] bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border border-gray-200/60 dark:border-gray-700/60 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 relative text-start">
                        <div
                          className={`absolute -top-1.5 ${
                            index >= 3 ? 'end-10' : 'start-1/2 -translate-x-1/2 rtl:translate-x-1/2'
                          } w-3 h-3 bg-white dark:bg-gray-900 border-t border-s border-gray-200/60 dark:border-gray-700/60 rotate-45`}
                        />

                        {category.items.map((tool) => {
                          const Icon = tool.icon;
                          const isActive = pathname === tool.path;
                          const toolKey = pathToToolKey(tool.path);
                          return (
                            <Link
                              key={tool.path}
                              href={tool.path}
                              className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-200 group/item ${
                                isActive
                                  ? 'bg-indigo-50/80 dark:bg-indigo-900/20 shadow-sm ring-1 ring-indigo-200 dark:ring-indigo-800'
                                  : 'hover:bg-gray-50 dark:hover:bg-gray-800/60'
                              }`}
                            >
                              <div
                                className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg transition-colors ${
                                  isActive
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 group-hover/item:bg-indigo-100 dark:group-hover/item:bg-indigo-900/50 text-gray-600 dark:text-gray-300 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400'
                                }`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="pt-0.5 min-w-0">
                                <div
                                  className={`font-bold mb-0.5 text-sm ${
                                    isActive
                                      ? 'text-indigo-900 dark:text-indigo-200'
                                      : 'text-gray-900 dark:text-white group-hover/item:text-indigo-700 dark:group-hover/item:text-indigo-300'
                                  }`}
                                >
                                  {catalogT(`${toolKey}.name`)}
                                </div>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight">
                                  {catalogT(`${toolKey}.shortDesc`)}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </li>
                );
              })}

              {/* Custom ZIP Mega Menu */}
              <li className="relative group hidden xl:block">
                <button
                  type="button"
                  className="flex items-center gap-1 xl:gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-xl transition-colors font-bold text-xs xl:text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <span>{navT('allZipTools')}</span>
                  <ChevronDownIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 opacity-70" aria-hidden="true" />
                </button>

                <div className="absolute top-full end-0 xl:start-1/2 xl:end-auto xl:-translate-x-1/2 rtl:xl:translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                  <div className="w-[min(920px,calc(100vw-2rem))] bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border border-gray-200/60 dark:border-gray-700/60 rounded-2xl shadow-2xl p-5 pb-6 grid grid-cols-3 gap-5 relative max-h-[calc(100vh-110px)] overflow-y-auto text-start">
                    <div className="absolute -top-1.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-3 h-3 bg-white dark:bg-gray-900 border-t border-s border-gray-200/60 dark:border-gray-700/60 rotate-45" />

                    {zipColumns.map((colSections, colIdx) => (
                      <div key={colIdx} className="space-y-4">
                        {colSections.map((section) => {
                          const sectionKey = NAV_CATEGORY_KEYS[section.header];
                          const sectionTitle = sectionKey ? navT(sectionKey) : section.header;
                          return (
                            <div key={section.header} className="space-y-1.5">
                              <h3 className="text-[11px] font-black tracking-wider text-gray-500 dark:text-gray-400 uppercase px-2.5">
                                {sectionTitle}
                              </h3>
                              <div className="space-y-0.5">
                                {section.items.map((tool) => {
                                  const Icon = tool.icon;
                                  const isActive = pathname === tool.path;
                                  const toolKey = pathToToolKey(tool.path);
                                  return (
                                    <Link
                                      key={tool.path}
                                      href={tool.path}
                                      className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl transition-all duration-150 group/item ${
                                        isActive
                                          ? 'bg-indigo-50/90 dark:bg-indigo-900/25 shadow-xs ring-1 ring-indigo-300 dark:ring-indigo-700'
                                          : 'hover:bg-gray-50 dark:hover:bg-gray-800/70'
                                      }`}
                                    >
                                      <div
                                        className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg transition-colors ${
                                          isActive
                                            ? 'bg-indigo-600 text-white shadow-sm'
                                            : 'bg-gray-100 dark:bg-gray-800 group-hover/item:bg-indigo-100 dark:group-hover/item:bg-indigo-900/50 text-gray-600 dark:text-gray-300 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400'
                                        }`}
                                      >
                                        <Icon className="w-4 h-4" />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <div
                                          className={`font-bold text-[13px] leading-snug truncate ${
                                            isActive
                                              ? 'text-indigo-900 dark:text-indigo-200'
                                              : 'text-gray-900 dark:text-white group-hover/item:text-indigo-700 dark:group-hover/item:text-indigo-300'
                                          }`}
                                        >
                                          {catalogT(`${toolKey}.name`)}
                                        </div>
                                        <div className="text-[11px] text-gray-500 dark:text-gray-400 truncate leading-none mt-0.5">
                                          {catalogT(`${toolKey}.shortDesc`)}
                                        </div>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>

            {/* Actions & Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <LanguageSwitcher />
              <div className="hidden lg:flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  aria-label={theme === 'dark' ? navT('switchToLight') : navT('switchToDark')}
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-colors text-gray-600 dark:text-gray-300"
                >
                  {theme === 'dark' ? <FaSun className="w-4 h-4" aria-hidden="true" /> : <FaMoon className="w-4 h-4" aria-hidden="true" />}
                </button>

                <button
                  type="button"
                  aria-label={navT('share')}
                  onClick={() => setIsOpen(true)}
                  className="p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition-colors text-gray-600 dark:text-gray-300"
                >
                  <FaShareAlt className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                type="button"
                aria-label={navT('openMenu')}
                className="lg:hidden min-w-11 min-h-11 p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center justify-center"
                onClick={() => setMobileMenuOpen(true)}
              >
                <FaBars className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile Slide-out Menu */}
          <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden fixed inset-0 z-50">
            <DialogBackdrop className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />

            <DialogPanel className="fixed inset-y-0 start-0 w-4/5 max-w-sm bg-white dark:bg-gray-900 shadow-2xl">
              <motion.div
                initial={{ x: isRtl ? '100%' : '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: isRtl ? '100%' : '-100%' }}
                transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                className="flex h-full flex-col overflow-y-auto px-4 py-6"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-8 ps-2">
                  <Link href="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                    <AppLogo showText={false} iconClassName="w-9 h-9 sm:w-10 sm:h-10" className="flex-shrink-0" />
                    <div className="text-start">
                      <div dir="ltr" className="font-black tracking-tight text-base leading-none">
                        <span className="text-gray-900 dark:text-white">Convert</span>
                        <span className="bg-gradient-to-r from-[#6C5CE7] to-[#4A90E2] bg-clip-text text-transparent">AllNow</span>
                      </div>
                      <p className="text-[9px] text-gray-500 uppercase font-bold tracking-wider mt-0.5">{navT('tagline')}</p>
                    </div>
                  </Link>

                  <button
                    type="button"
                    aria-label={navT('closeMenu')}
                    className="min-w-11 min-h-11 p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors bg-gray-50 dark:bg-gray-800/50 flex items-center justify-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaTimes className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Accordion Categories */}
                <div className="flex-1 mb-6">
                  {MEGA_MENU_ITEMS.map((category) => (
                    <MobileMenuCategory
                      key={category.category}
                      category={category}
                      pathname={pathname}
                      setMobileMenuOpen={setMobileMenuOpen}
                    />
                  ))}
                  <MobileMenuCategory
                    category={{
                      category: 'Archive & ZIP Tools',
                      items: ZIP_MENU_ITEMS.flatMap((section) => section.items),
                    }}
                    pathname={pathname}
                    setMobileMenuOpen={setMobileMenuOpen}
                  />
                </div>

                {/* Mobile Drawer Settings */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
                  <div className="inline-flex items-center justify-between w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <div className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {theme === 'dark' ? <FaMoon className="w-4 h-4" aria-hidden="true" /> : <FaSun className="w-4 h-4" aria-hidden="true" />}
                      <span>{navT('darkMode')}</span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={theme === 'dark'}
                      aria-label={navT('darkMode')}
                      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                      className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${
                        theme === 'dark' ? 'bg-indigo-500' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${
                          theme === 'dark' ? 'start-[22px]' : 'start-[4px]'
                        }`}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsOpen(true);
                    }}
                    className="inline-flex items-center justify-between w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                      <FaShareAlt className="w-4 h-4" aria-hidden="true" />
                      <span>{navT('shareConvertAllNow')}</span>
                    </div>
                    <FaChevronRight className="w-3.5 h-3.5 text-gray-400 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>

                {/* Drawer Footer */}
                <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-800">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-400">
                    <span dir="ltr">v1.0.0</span>
                    <span className="text-indigo-500 dark:text-indigo-400">{navT('freeBadge')}</span>
                  </div>
                </div>
              </motion.div>
            </DialogPanel>
          </Dialog>
        </nav>

        <ShareDialog isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </header>
    </>
  );
};

export default Navbar;
