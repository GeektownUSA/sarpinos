'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from '../home/Specials.module.css';
import specialsBKG from '../../public/circle-outline-1.svg';

const SpecialsCarousel = ({ specialsData }) => {
  const listRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [canScroll, setCanScroll] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const overflows = () => {
    const el = listRef.current;
    return Boolean(el) && el.scrollWidth > el.clientWidth + 1;
  };

  // Only offer dragging when the specials don't all fit on screen. Re-check
  // whenever the list or its cards change size (window resize, late CSS).
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const update = () => setCanScroll(overflows());
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    Array.from(el.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [specialsData]);

  // Click-and-drag scrolling for mouse users. Touch and trackpads already
  // scroll natively, so only mouse pointers are handled here.
  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !overflows()) return;
    e.preventDefault();
    const el = listRef.current;
    drag.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const state = drag.current;
    if (!state.active) return;
    const deltaX = e.clientX - state.startX;
    if (Math.abs(deltaX) > 3) state.moved = true;
    listRef.current.scrollLeft = state.scrollLeft - deltaX;
  };

  const endDrag = (e) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (listRef.current.hasPointerCapture(e.pointerId)) {
      listRef.current.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  // A drag shouldn't count as a click on whatever is under the pointer.
  const handleClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const classNames = [
    styles.carousel,
    canScroll ? styles.draggable : '',
    isDragging ? styles.dragging : '',
  ].filter(Boolean).join(' ');

  return (
    <ul
      ref={listRef}
      className={classNames}
      style={{ gridTemplateColumns: `repeat(${specialsData.length}, 1fr)` }}
      tabIndex={canScroll ? 0 : undefined}
      aria-label="National specials"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={handleClickCapture}
    >
      {specialsData.map((item, index) => (
        <li className={styles.carouselItem} key={index}>
          <Image src={specialsBKG} alt="" className={styles.specialsBkg} draggable={false} />
          <div className={styles.item}>
            {/* 👇 Move native post content to the top */}
            {item.content?.rendered && (
              <div
                className={styles.description}
                dangerouslySetInnerHTML={{ __html: item.content.rendered }}
              />
            )}

            <h3
              className={styles.title}
              dangerouslySetInnerHTML={{ __html: item.acf.title_of_special || '' }}
            />
            <p className={styles.withcode}>with code</p>
            <h3 className={styles.code}>{item.title.rendered}</h3>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default SpecialsCarousel;
