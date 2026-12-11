'use client';
import { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../context/useThemeProvider';

import Link from 'next/link';
import SpecialsCarousel from '@/app/components/SpecialsCarousel';
import { filterActiveSpecials } from '@/app/lib/specials';
import styles from './Specials.module.css';
const Specials = ({ data, specialsData }) => {
  const theme = useContext(ThemeContext);
  const isDay = theme === 'day';

  // The server already filtered by date; re-check in the browser so a special
  // that ended since this page was cached disappears right away.
  const [activeSpecials, setActiveSpecials] = useState(specialsData || []);
  useEffect(() => {
    setActiveSpecials(filterActiveSpecials(specialsData));
  }, [specialsData]);

  return (
    <section className={`viewport text-align-center ${styles.specials} ${isDay ? 'red-color' : 'lightgreen-color'}`} style={{ padding: '7rem 0' }}>
      <div className="full-page-container">
        <div className={styles.content}>
          <h2>{data.acf.national_specials_headline}</h2>
          {/*<p>{data.acf.national_specials_paragraph}</p>*/}
          <p dangerouslySetInnerHTML={{ __html: data.acf.national_specials_paragraph }} />
        </div>
        <div className={styles.wrapper}>
          <div className={styles.container}>
            <SpecialsCarousel specialsData={activeSpecials} />
          </div>
        </div>
        <div style={{ margin: '2rem 0' }}>

        </div>
        <Link href="/menu/national-specials" className={`btn ${isDay ? 'secondary-btn' : 'primary-btn'}`}><span>See More Specials</span></Link>
      </div>
    </section>
  )
}

export default Specials;