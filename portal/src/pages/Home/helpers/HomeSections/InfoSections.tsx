import type { FC } from 'react';
import { Typography } from '@forgedevstack/bear';
import { DEMOS } from '@/constants';
import { HomeDemoCard } from '../HomeDemoCard';
import type { HomeCopy } from '../../Home.i18n';

export const CardSection: FC<{ title: string; cards: Array<[string, string]> | string[][] }> = ({ title, cards }) => (
  <section className="home-section">
    <Typography variant="h2" className="home-heading">{title}</Typography>
    <div className="home-cards">
      {cards.map(([name, text]) => (
        <div key={name} className="home-card">
          <strong>{name}</strong>
          <div className="home-muted">{text}</div>
        </div>
      ))}
    </div>
  </section>
);

export const FaqSection: FC<{ copy: HomeCopy }> = ({ copy }) => (
  <section className="home-section">
    <Typography variant="h2" className="home-heading">{copy.questions}</Typography>
    {copy.faq.map(([question, answer]) => (
      <details key={question} className="home-card home-faq">
        <summary>{question}</summary>
        <p className="home-muted">{answer}</p>
      </details>
    ))}
  </section>
);

export const DemoSection: FC<{ title: string }> = ({ title }) => (
  <>
    <Typography variant="h2" className="home-heading">{title}</Typography>
    <div className="home-cards">
      {DEMOS.slice(0, 6).map((demo) => (
        <HomeDemoCard key={demo.id} demo={demo} />
      ))}
    </div>
  </>
);
