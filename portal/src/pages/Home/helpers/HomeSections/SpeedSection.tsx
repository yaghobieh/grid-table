import type { FC } from 'react';
import { useEffect, useState } from 'react';
import { Button, Flex, Typography, useBear } from '@forgedevstack/bear';
import { GridTable } from '@forgedevstack/grid-table';
import type { StaffMember } from '@/data/staff.data';
import { HOME_COLUMNS } from '../../Home.columns';
import type { HomeCopy } from '../../Home.i18n';
import { BIG_ROW_COUNT, LIVE_INTERVAL_MS, LIVE_SALARY_STEP, SMALL_ROW_COUNT, SPEED_ROW_HEIGHT, SPEED_TABLE_HEIGHT } from '../../Home.redesign.const';
import { buildStaffRows } from '../../Home.utils';

export const SpeedSection: FC<{ copy: HomeCopy }> = ({ copy }) => {
  const { mode } = useBear();
  const [rows, setRows] = useState(() => buildStaffRows(SMALL_ROW_COUNT));
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!live) return;
    const timer = window.setInterval(() => {
      setRows((current) => current.map((row, index) => (index < SPEED_ROW_HEIGHT ? { ...row, salary: row.salary + LIVE_SALARY_STEP } : row)));
    }, LIVE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [live]);

  return (
    <section className="home-section">
      <Typography variant="h2" className="home-heading">{copy.speedTitle}</Typography>
      <Typography className="home-muted">{copy.speedText}</Typography>
      <Flex gap={2} wrap="wrap" className="my-4">
        <Button size="sm" variant="grid" disabled={rows.length === BIG_ROW_COUNT} onClick={() => setRows(buildStaffRows(BIG_ROW_COUNT))}>{copy.load}</Button>
        <Button size="sm" variant={live ? 'primary' : 'outline'} aria-pressed={live} onClick={() => setLive((value) => !value)}>{copy.live}</Button>
        <Typography variant="body2" className="home-muted" data-testid="row-count">{rows.length.toLocaleString()}</Typography>
      </Flex>
      <div className="home-scroll" style={{ height: SPEED_TABLE_HEIGHT }}>
        <GridTable<StaffMember> data={rows} columns={HOME_COLUMNS} themeMode={mode} getRowId={(row) => row.id} showPagination={false} virtualize />
      </div>
    </section>
  );
};
