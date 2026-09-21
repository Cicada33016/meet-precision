'use client';
import React from 'react';
import { stats } from '@/lib/content';
import { CalendarIcon, UsersIcon, ShieldCheckIcon, BoxIcon } from '@/components/ui/Icons';
import styles from './Hero.module.css';

const iconMap = {
  calendar: CalendarIcon,
  box: BoxIcon,
  users: UsersIcon,
  shield: ShieldCheckIcon,
};

export default function HeroMetrics() {
  return (
    <div className={styles.metricsRail} data-hero-metrics aria-label="Company Statistics">
      <div className={styles.metricsInner}>
        {stats.map((stat, i) => {
          const Icon = iconMap[stat.icon] || CalendarIcon;
          return (
            <React.Fragment key={stat.label}>
              {i > 0 && <div className={styles.metricsSeparator} aria-hidden="true" />}
              <div className={styles.metricItem}>
                <div className={styles.metricIconWrap} aria-hidden="true">
                  <Icon size={18} className={styles.metricIcon} />
                </div>
                <div className={styles.metricData}>
                  <div className={styles.metricValue}>
                    {stat.prefix && <span className={styles.metricPrefix}>{stat.prefix} </span>}
                    {stat.value}
                    {stat.suffix && <span className={styles.metricSuffix}>{stat.suffix}</span>}
                  </div>
                  <div className={styles.metricLabel}>{stat.label}</div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
