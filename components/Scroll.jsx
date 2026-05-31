"use client"
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

/**
 * Portfolio logo carousel.
 *
 * Mobile fix notes
 * ────────────────
 * Old version had:
 *   • Hard-coded `ITEM_WIDTH = 248` for scroll math
 *   • Fixed `w-55` (220px) cards + `mr-8` (32px)
 *   • Fixed `size={40}` chevrons + `gap-4` between chevrons and rail
 *
 * On a 375px phone, after the parent's padding, this left almost
 * no room for any card to show — the chevrons + gaps consumed the
 * viewport.
 *
 * This version:
 *   • Cards scale: w-36 → w-44 → w-52 → w-56 across breakpoints
 *   • Right margins scale: mr-3 → mr-4 → mr-6 → mr-8
 *   • Chevrons scale: 24px → 32px → 40px
 *   • Gap between chevrons and rail: 1 → 2 → 4
 *   • Scroll math uses MEASURED card width (ResizeObserver) instead
 *     of a hardcoded constant, so it works at every breakpoint
 *     even when widths change on viewport resize.
 */
const Scroll = () => {
  const data = [
    { id: 1, img: '/images/Logo.png',                name: "Aypasa Liftech" },
    { id: 2, img: '/images/TechmateFrameLogo.png',   name: "Techmate"       },
    { id: 3, img: '/images/Logo.svg',                name: "Gobooze"        },
    { id: 4, img: '/images/first-house-logo.jpeg',   name: "First House"    },
    { id: 6, img: '/images/fg-elevartors.jpeg',      name: "FG Elevators"   },
    { id: 7, img: '/images/essar-logo.jpeg',         name: "Essar"          },
  ];

  const tripled = [...data, ...data, ...data];

  const sliderRef = useRef(null);
  const itemWidthRef = useRef(252); // sensible default; updated on mount

  /* Measure the actual rendered slot width (card + right margin)
     so scroll math is correct at every breakpoint. */
  const measureItemWidth = () => {
    const slider = sliderRef.current;
    if (!slider) return 252;
    const firstCard = slider.querySelector('[data-scroll-card]');
    if (!firstCard) return 252;
    const rect = firstCard.getBoundingClientRect();
    const styles = getComputedStyle(firstCard);
    const marginRight = parseFloat(styles.marginRight) || 0;
    return Math.round(rect.width + marginRight);
  };

  /* Place the rail at the start of the second copy of cards so the
     user can scroll left or right and we can wrap seamlessly. */
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    itemWidthRef.current = measureItemWidth();
    slider.style.scrollBehavior = 'auto';
    slider.scrollLeft = data.length * itemWidthRef.current;

    /* Re-measure on window resize so card widths stay in sync. */
    const onResize = () => {
      itemWidthRef.current = measureItemWidth();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Wrap-around — when the user scrolls past the last set, jump
     silently back to the matching position in the middle set. */
  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const itemWidth = itemWidthRef.current;
    const oneSetWidth = data.length * itemWidth;
    const twoSetsWidth = oneSetWidth * 2;

    if (slider.scrollLeft >= twoSetsWidth - itemWidth) {
      slider.style.scrollBehavior = 'auto';
      slider.scrollLeft = oneSetWidth;
    } else if (slider.scrollLeft <= itemWidth) {
      slider.style.scrollBehavior = 'auto';
      slider.scrollLeft = oneSetWidth;
    }
  };

  const slideLeft = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.style.scrollBehavior = 'smooth';
    slider.scrollLeft -= itemWidthRef.current * 2;
  };

  const slideRight = () => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.style.scrollBehavior = 'smooth';
    slider.scrollLeft += itemWidthRef.current * 2;
  };

  /* Auto-advance one card every 3s. */
  useEffect(() => {
    const interval = setInterval(() => {
      const slider = sliderRef.current;
      if (!slider) return;
      slider.style.scrollBehavior = 'smooth';
      slider.scrollLeft += itemWidthRef.current;
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div role="main">
      {/* gap and flex-shrink-0 ensure chevrons stay tight to the rail
          on phones (no wasted horizontal space). */}
      <div className='relative flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 mt-6 sm:mt-8 md:mt-10'>

        <button
          type="button"
          aria-label="Scroll left"
          onClick={slideLeft}
          className='shrink-0 text-slate-400 hover:text-violet-600 cursor-pointer transition-colors duration-300 p-1 sm:p-1.5 rounded-full hover:bg-violet-50'
        >
          <MdChevronLeft className='w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10' />
        </button>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className='flex-1 min-w-0 h-full overflow-x-scroll whitespace-nowrap scroll-smooth scrollbar-hide'
        >
          {tripled.map((item, index) => (
            <div
              key={index}
              data-scroll-card
              className="
                inline-block align-top cursor-pointer text-center
                w-36 sm:w-44 md:w-52 lg:w-56 xl:w-60
                mr-3 sm:mr-4 md:mr-6 lg:mr-8 xl:mr-10
                bg-white border border-violet-200 rounded-xl
                p-2 sm:p-3
                hover:border-violet-400 hover:bg-violet-50
                transition-all duration-300 group
                shadow-sm hover:shadow-md
              "
            >
              {/* Fixed-height image frame so every card looks balanced —
                  small logos centred with whitespace, tall logos shrink to fit. */}
              <div className="h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36 w-full flex items-center justify-center p-1 sm:p-2 overflow-hidden">
                <Image
                  className='max-h-full max-w-full object-contain ease-in-out duration-300 group-hover:scale-105 transition-transform'
                  src={item.img}
                  alt={item.name}
                  width={160}
                  height={128}
                  loading="lazy"
                  decoding="async"
                  style={{ objectFit: 'contain', height: '100%', width: '100%' }}
                  unoptimized={item.img.endsWith('.svg')}
                />
              </div>
              <h1 className="mt-1 sm:mt-2 font-semibold text-xs sm:text-sm md:text-base text-slate-600 group-hover:text-slate-800 transition-colors duration-300 truncate">
                {item.name}
              </h1>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll right"
          onClick={slideRight}
          className='shrink-0 text-slate-400 hover:text-violet-600 cursor-pointer transition-colors duration-300 p-1 sm:p-1.5 rounded-full hover:bg-violet-50'
        >
          <MdChevronRight className='w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10' />
        </button>
      </div>
    </div>
  );
};

export default Scroll;
