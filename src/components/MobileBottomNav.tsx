/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import { ChevronUp, Clover, Film, Home, Search, Star, Tv } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

interface MobileBottomNavProps {
  /**
   * 主动指定当前激活的路径。当未提供时，自动使用 usePathname() 获取的路径。
   */
  activePath?: string;
  /**
   * 是否默认折叠（用于 Hanime 页面）
   */
  collapsible?: boolean;
}

const MobileBottomNav = ({
  activePath,
  collapsible = false,
}: MobileBottomNavProps) => {
  const pathname = usePathname();

  // 当前激活路径：优先使用传入的 activePath，否则回退到浏览器地址
  const currentActive = activePath ?? pathname;

  const [navItems, setNavItems] = useState([
    { icon: Home, label: '首页', href: '/' },
    { icon: Search, label: '搜索', href: '/search' },
    {
      icon: Film,
      label: '电影',
      href: '/douban?type=movie',
    },
    {
      icon: Tv,
      label: '剧集',
      href: '/douban?type=tv',
    },
    {
      icon: Clover,
      label: '综艺',
      href: '/douban?type=show',
    },
    {
      icon: Star,
      label: 'Hanime',
      href: '/hanime',
    },
  ]);

  // 折叠状态
  const [isCollapsed, setIsCollapsed] = useState(collapsible);

  useEffect(() => {
    const runtimeConfig = (window as any).RUNTIME_CONFIG;
    if (runtimeConfig?.CUSTOM_CATEGORIES?.length > 0) {
      const customItems = runtimeConfig.CUSTOM_CATEGORIES.map(
        (category: any) => {
          const categoryType = category.type;
          const categoryName = category.name;
          const categoryQuery = category.query;
          return {
            icon: categoryType === 'movie' ? Film : Tv,
            label: categoryName,
            href: `/douban?type=${categoryType}&query=${encodeURIComponent(
              categoryQuery
            )}`,
          };
        }
      );

      // 将自定义分类插入到"综艺"之后
      const baseItems = [
        { icon: Home, label: '首页', href: '/' },
        { icon: Search, label: '搜索', href: '/search' },
        {
          icon: Film,
          label: '电影',
          href: '/douban?type=movie',
        },
        {
          icon: Tv,
          label: '剧集',
          href: '/douban?type=tv',
        },
        {
          icon: Clover,
          label: '综艺',
          href: '/douban?type=show',
        },
      ];

      setNavItems([
        ...baseItems,
        ...customItems,
        {
          icon: Star,
          label: 'Hanime',
          href: '/hanime',
        },
      ]);
    }
  }, []);

  return (
    <>
      {/* 折叠按钮 - 仅在可折叠模式下显示 */}
      {collapsible && isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className='fixed bottom-0 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-t-lg shadow-lg transition-all'
          style={{
            paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))',
          }}
        >
          <ChevronUp className='w-5 h-5' />
        </button>
      )}

      {/* 导航栏 */}
      <nav
        className={`fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-transform duration-300 ${
          collapsible && isCollapsed ? 'translate-y-full' : 'translate-y-0'
        }`}
        style={{
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* 收起按钮 - 仅在可折叠模式且展开时显示 */}
        {collapsible && !isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className='absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-t-lg text-xs'
          >
            收起
          </button>
        )}

        <div
          className='flex justify-around items-center h-14'
          style={{
            width: '100vw',
            overflowX: 'auto',
            overflowY: 'hidden',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentActive === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 transition-colors flex-shrink-0 ${
                  isActive
                    ? 'text-green-600 dark:text-green-500'
                    : 'text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-500'
                }`}
                style={{
                  width: `${100 / navItems.length}vw`,
                  minWidth: '60px',
                }}
              >
                <Icon className='w-5 h-5' />
                <span className='text-xs'>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default MobileBottomNav;
