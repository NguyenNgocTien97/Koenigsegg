import React, { Children, isValidElement } from 'react';
import clsx from 'clsx';

const StickyTabItem = () => {
  return null;
};

const StickyTabs = ({
  children,
  mainNavHeight = '4rem',
  rootClassName = "bg-black text-white",
  navSpacerClassName = "border-b border-yellow-500/20 bg-black/90 backdrop-blur-md",
  sectionClassName = "bg-[#070707] border-b border-gray-900",
  stickyHeaderContainerClassName = "shadow-2xl",
  headerContentWrapperClassName = "border-b border-t border-yellow-500/30 bg-black/95 backdrop-blur-xl",
  headerContentLayoutClassName = "mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8",
  titleClassName = "my-0 text-xl font-light tracking-[0.2em] uppercase text-white md:text-2xl lg:text-3xl",
  contentLayoutClassName = "mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8",
}) => {
  const stickyTopValue = `calc(${mainNavHeight} - 1px)`;
  const navHeightStyle = { height: mainNavHeight };
  const stickyHeaderStyle = { top: stickyTopValue };

  return (
    <div className={clsx("overflow-clip", rootClassName)}>
      <div
        className={clsx(
          "sticky left-0 top-0 z-20 w-full",
          navSpacerClassName
        )}
        style={navHeightStyle}
        aria-hidden="true"
      />

      {Children.map(children, (child) => {
        if (!isValidElement(child) || child.type !== StickyTabItem) {
          if (process.env.NODE_ENV === 'development' && child != null) {
            console.warn('StickyTabs component expects <StickyTabs.Item> components as direct children.');
          }
          return null;
        }

        const { title, id, patentCode, children: itemContent } = child.props;

        return (
          <section
            key={id}
            id={id}
            className={clsx(
              "relative overflow-clip",
              sectionClassName
            )}
          >
            <div
              className={clsx(
                "sticky z-30 -mt-px flex flex-col",
                stickyHeaderContainerClassName
              )}
              style={stickyHeaderStyle}
            >
              <div className={clsx(headerContentWrapperClassName)}>
                <div className={clsx(headerContentLayoutClassName)}>
                  <div className="flex items-center justify-between">
                    <div>
                      {patentCode && (
                        <span className="text-[10px] font-mono text-yellow-500 uppercase tracking-widest block mb-1">
                          {patentCode} // KOENIGSEGG IN-HOUSE PATENT
                        </span>
                      )}
                      <h2 className={clsx(titleClassName)}>
                        {title}
                      </h2>
                    </div>
                    <span className="hidden sm:inline-block text-xs font-mono text-yellow-500/80 border border-yellow-500/30 px-3 py-1 rounded bg-yellow-500/10">
                      PATENTED TECH
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className={clsx(contentLayoutClassName)}>
              {itemContent}
            </div>
          </section>
        );
      })}
    </div>
  );
};

StickyTabs.Item = StickyTabItem;

export default StickyTabs;
