import { FC, useEffect, useState } from 'react';
import type { TableDensity } from '@forgedevstack/grid-table';
import { Layout } from '@/components/Layout';
import { useI18n } from '@/i18n';
import { HOME_COPY } from './Home.i18n';
import { DEMOS_SECTION_ID, SHOWCASE_SECTION_ID } from './Home.const';
import { PALETTES, type PaletteId } from './Home.redesign.const';
import { CardSection, DemoSection, FaqSection, SpeedSection, ThemeSection } from './helpers/HomeSections';
import { HomeGrid } from './helpers/HomeGrid';
import { HomeHero } from './helpers/HomeHero';
import { HomeTrailer } from './helpers/HomeTrailer';

export const Home: FC = () => {
  const { t, locale } = useI18n();
  const copy = HOME_COPY[locale];
  const [palette, setPalette] = useState<PaletteId>('forest');
  const [density, setDensity] = useState<TableDensity>('comfortable');

  useEffect(() => {
    const id = window.location.hash?.replace(/^#/, '');
    if (!id) return;
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  return (
    <Layout>
      <div className="home-page">
        <HomeHero copy={copy} />
        <HomeGrid copy={copy} theme={{ colors: PALETTES[palette], density }} />
        <section id={SHOWCASE_SECTION_ID} className="home-section">
          <h2 className="home-heading">{copy.video}</h2>
          <HomeTrailer />
        </section>
        <CardSection title={copy.newTitle} cards={copy.news} />
        <SpeedSection copy={copy} />
        <ThemeSection copy={copy} palette={palette} density={density} onPalette={setPalette} onDensity={setDensity} />
        <CardSection title={copy.releases} cards={copy.notes} />
        <FaqSection copy={copy} />
        <section id={DEMOS_SECTION_ID} className="home-section">
          <DemoSection title={t.home.demosAndExamples} />
        </section>
      </div>
    </Layout>
  );
};
