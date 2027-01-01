import type { FC } from 'react';
import { useState } from 'react';
import { Link } from '@forgedevstack/forge-compass/react';
import { Badge, Button, Flex, Typography } from '@forgedevstack/bear';
import { CURRENT_VERSION } from '@/constants/numbers.const';
import type { HomeCopy } from '../../Home.i18n';
import { COPIED_RESET_MS, INSTALL_COMMAND } from '../../Home.redesign.const';

export const HomeHero: FC<{ copy: HomeCopy }> = ({ copy }) => {
  const [copied, setCopied] = useState(false);
  const copyInstall = async () => {
    await navigator.clipboard.writeText(INSTALL_COMMAND);
    setCopied(true);
    window.setTimeout(() => setCopied(false), COPIED_RESET_MS);
  };

  return (
    <div className="home-hero">
      <div>
        <Badge variant="success">v{CURRENT_VERSION}</Badge>
        <Typography variant="h1" className="home-title">{copy.title}</Typography>
        <Typography className="home-muted">{copy.lead}</Typography>
      </div>
      <Flex direction="column" gap={3}>
        <div className="home-install">
          <code dir="ltr">{INSTALL_COMMAND}</code>
          <Button size="sm" variant="outline" onClick={copyInstall}>{copied ? copy.copied : copy.copy}</Button>
        </div>
        <Flex gap={2} wrap="wrap">
          <Link to="/docs/getting-started"><Button variant="grid">{copy.start}</Button></Link>
          <Link to="/demos"><Button variant="outline">{copy.demos}</Button></Link>
        </Flex>
      </Flex>
    </div>
  );
};
