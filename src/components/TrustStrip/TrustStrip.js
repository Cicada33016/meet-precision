'use client';
import { useRef } from 'react';
import { stats } from '@/lib/content';
import { useRevealAll } from '@/lib/motion';
import { CalendarIcon, UsersIcon, MachineIcon, CheckIcon, GearIcon, ShieldCheckIcon, BoxIcon } from '@/components/ui/Icons';
import styles from './TrustStrip.module.css';

const iconMap = {
  gear: GearIcon,
  calendar: CalendarIcon,
  users: UsersIcon,
  machines: MachineIcon,
  shield: ShieldCheckIcon,
  box: BoxIcon,
  check: CheckIcon,
};

export default function TrustStrip() {
  const ref = useRef(null);
  useRevealAll(ref);

  return (
    <section className={styles.strip} ref={ref} aria-label="Company statistics">
      <div className={`container ${styles.inner}`}>
        {stats.map((stat, i) => {
          const Icon = iconMap[stat.icon];
          return (
            <div
              key={stat.label}
              className={styles.item}
              data-motion-reveal
              data-delay={String(i + 1)}
            >
              <div className={styles.icon}>
                <Icon size={24} />
              </div>
              <div className={styles.textBlock}>
                <div className={styles.value}>
                  {stat.prefix && <span className={styles.prefix}>{stat.prefix} </span>}
                  {stat.value}
                  {stat.suffix && <span className={styles.suffix}>{stat.suffix}</span>}
                </div>
                <div className={styles.label}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
