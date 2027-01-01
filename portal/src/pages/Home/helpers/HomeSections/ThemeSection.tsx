import type { FC } from 'react';
import { Button, Flex, Typography, useBear } from '@forgedevstack/bear';
import type { TableDensity } from '@forgedevstack/grid-table';
import type { HomeCopy } from '../../Home.i18n';
import { DENSITIES, PALETTE_IDS, type PaletteId } from '../../Home.redesign.const';

interface ThemeSectionProps {
  copy: HomeCopy;
  palette: PaletteId;
  density: TableDensity;
  onPalette: (palette: PaletteId) => void;
  onDensity: (density: TableDensity) => void;
}

export const ThemeSection: FC<ThemeSectionProps> = ({ copy, palette, density, onPalette, onDensity }) => {
  const { mode, toggleMode } = useBear();

  return (
    <section className="home-section">
      <Typography variant="h2" className="home-heading">{copy.themeTitle}</Typography>
      <Typography className="home-muted">{copy.themeText}</Typography>
      <Flex gap={2} wrap="wrap" className="mt-4">
        {PALETTE_IDS.map((id) => (
          <Button key={id} size="sm" variant={id === palette ? 'primary' : 'outline'} aria-pressed={id === palette} onClick={() => onPalette(id)}>{copy.palettes[id]}</Button>
        ))}
        <Button size="sm" variant="outline" onClick={toggleMode}>{mode === 'dark' ? '☀' : '☾'}</Button>
      </Flex>
      <Flex gap={2} wrap="wrap" className="mt-2">
        {DENSITIES.map((id) => (
          <Button key={id} size="sm" variant={id === density ? 'primary' : 'outline'} aria-pressed={id === density} onClick={() => onDensity(id)}>{copy.densities[id]}</Button>
        ))}
      </Flex>
    </section>
  );
};
