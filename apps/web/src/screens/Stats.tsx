import { useState, useMemo } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Phone, TabBar, Card, IconBadge } from '@/design/primitives';
import { Icon, type IconName } from '@/design/Icon';
import { FIT, type I18NStrings } from '@/design/tokens';
import { usePrefs, useT } from '@/stores/prefs';
import { useTabNav } from '@/hooks/useTabNav';
import { useDiary } from '@/stores/diary';
import { useProfile } from '@/stores/profile';
import { ymd, todayYmd } from '@/data/date';

const PERIOD_KEYS = ['week', 'month', 'year'] as const;
const ACTIVITY_COLORS = [FIT.primary, FIT.carbs, FIT.protein, FIT.purple, FIT.orange];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export function StatsScreen() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const onTab = useTabNav();
  const [period, setPeriod] = useState<(typeof PERIOD_KEYS)[number]>('week');

  const targetKcal = useProfile(s => s.targetKcal) || 2000;
  const entries = useDiary(s => s.entries) || [];
  const activities = useDiary(s => s.activities) || [];
  const weightRecords = useDiary(s => s.weight) || [];
  const waterRecords = useDiary(s => s.water) || [];

  const daysCount = period === 'week' ? 7 : period === 'month' ? 30 : 12;
  const today = new Date();

  const dataPoints = useMemo(() => {
    if (period === 'year') {
      return Array.from({ length: 12 }).map((_, i) => {
        const d = new Date(today.getFullYear(), i, 1);
        const mKey = `${d.getFullYear()}-${String(i + 1).padStart(2, '0')}`;
        return {
          label: d.toLocaleString(lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-US', { month: 'short' }),
          dateKey: mKey,
          isMonth: true
        };
      });
    }
    return Array.from({ length: daysCount }).map((_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (daysCount - 1 - i));
      const dKey = ymd(d);
      return {
        label: daysCount === 7 ? t.daysShort[(d.getDay() + 6) % 7] : d.getDate().toString(),
        dateKey: dKey,
        isMonth: false
      };
    });
  }, [period, daysCount, t.daysShort, lang]);

  const caloriesData = useMemo(() => dataPoints.map(p => {
    const dayEntries = p.isMonth 
      ? entries.filter(e => e.date.startsWith(p.dateKey))
      : entries.filter(e => e.date === p.dateKey);
    const kcal = dayEntries.reduce((sum, e) => sum + e.kcal, 0);
    return p.isMonth ? Math.round(kcal / 30) : kcal;
  }), [entries, dataPoints]);

  const periodActivities = useMemo(() => {
    return dataPoints.flatMap(p => 
      p.isMonth 
        ? activities.filter(a => a.date.startsWith(p.dateKey))
        : activities.filter(a => a.date === p.dateKey)
    );
  }, [activities, dataPoints]);

  const burnedData = useMemo(() => dataPoints.map(p => {
    const dayActs = p.isMonth 
      ? activities.filter(a => a.date.startsWith(p.dateKey))
      : activities.filter(a => a.date === p.dateKey);
    const kcal = dayActs.reduce((sum, a) => sum + (a.kcalBurned || 0), 0);
    return p.isMonth ? Math.round(kcal / 30) : kcal;
  }), [activities, dataPoints]);

  const weightData = useMemo(() => dataPoints.map(p => {
    const records = p.isMonth
      ? weightRecords.filter(r => r.date.startsWith(p.dateKey))
      : weightRecords.filter(r => r.date === p.dateKey);
    const last = records[records.length - 1];
    if (last) return last.kg;
    const prevRecords = weightRecords.filter(r => r.date <= p.dateKey).sort((a, b) => b.date.localeCompare(a.date));
    return prevRecords[0]?.kg || null;
  }), [weightRecords, dataPoints]);

  const avgKcal = Math.round(caloriesData.reduce((a, b) => a + b, 0) / dataPoints.length);
  const avgBurned = Math.round(burnedData.reduce((a, b) => a + b, 0) / dataPoints.length);
  const currentWeight = weightRecords[weightRecords.length - 1]?.kg ?? '—';

  const statsCards: Array<{ icon: IconName; label: string; value: number | string; unit: string; color: string }> = [
    { icon: 'apple', label: t.intake, value: avgKcal, unit: t.kcal, color: FIT.primary },
    { icon: 'fire', label: t.burned, value: avgBurned, unit: t.kcal, color: FIT.orange },
    { icon: 'scale', label: t.weight, value: currentWeight, unit: 'kg', color: FIT.purple },
    { icon: 'droplet', label: t.water, value: Math.round(waterRecords.reduce((s, r) => s + r.ml, 0) / 7), unit: 'ml', color: FIT.sky },
  ];

  return (
    <Phone>
      <div style={{ padding: '12px 24px 20px' }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: FIT.text, letterSpacing: 0, marginBottom: 24 }}>{t.stats}</div>
        
        <div style={{ display: 'flex', background: '#F1F5F9', padding: 4, borderRadius: 14, border: `1px solid ${FIT.border}` }}>
          {PERIOD_KEYS.map((p) => (
            <motion.button
              key={p}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPeriod(p)}
              style={{
                flex: 1, padding: '12px 0', borderRadius: 10, border: 'none',
                background: p === period ? FIT.primary : 'transparent',
                color: p === period ? '#fff' : FIT.textMuted,
                fontSize: 13, fontWeight: 900, cursor: 'pointer',
                textTransform: 'uppercase', letterSpacing: 0,
                transition: 'all 0.25s',
                boxShadow: p === period ? FIT.shadowSm : 'none',
              }}
            >
              {t[p]}
            </motion.button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 120px' }}>
        <div data-fit-stagger>
          {/* KPI Grid */}
          <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
            {statsCards.map((c, i) => (
              <Card key={i} pad={16} style={{ minHeight: 112 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <IconBadge icon={c.icon} color={c.color} size={34} radius={10} />
                  <span style={{ fontSize: 10, fontWeight: 900, color: FIT.textMuted, textTransform: 'uppercase', letterSpacing: 0 }}>{c.label}</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 900, color: FIT.text, fontFamily: FIT.mono }}>
                  {c.value}<span style={{ fontSize: 11, color: FIT.textMuted, marginLeft: 4 }}>{c.unit}</span>
                </div>
              </Card>
            ))}
          </motion.div>

          {/* Calories Chart */}
          <motion.div variants={itemVariants} style={{ marginBottom: 24 }}>
            <Card pad={20}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: FIT.text }}>{t.kcalBalance}</div>
                  <div style={{ fontSize: 11, color: FIT.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0 }}>{t.goal}: {targetKcal} kcal</div>
                </div>
                <Icon name="stats" size={24} color={FIT.primary} />
              </div>

              {/* Chart Legend */}
              <div style={{ display: 'flex', gap: 16, marginBottom: 16, paddingLeft: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 12, height: 3, borderRadius: 1.5, background: FIT.primary }} />
                  <span style={{ fontSize: 11, color: FIT.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0 }}>{t.intake}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 12, height: 1, borderTop: `2px dashed ${FIT.fat}` }} />
                  <span style={{ fontSize: 11, color: FIT.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0 }}>{t.goal}</span>
                </div>
              </div>

              <PremiumChart 
                data={caloriesData} 
                labels={dataPoints.map(p => p.label as string)} 
                color={FIT.primary} 
                target={targetKcal}
              />
            </Card>
          </motion.div>

          {/* Activity Mix */}
          <motion.div variants={itemVariants} style={{ marginBottom: 24 }}>
             <Card pad={20}>
                <div style={{ fontSize: 18, fontWeight: 900, color: FIT.text, marginBottom: 24 }}>{t.activities}</div>
                <ActivityDonut activities={periodActivities} t={t} />
             </Card>
          </motion.div>

          {/* Daily History */}
          <motion.div variants={itemVariants}>
            <div style={{ fontSize: 18, fontWeight: 900, color: FIT.text, marginBottom: 16, paddingLeft: 4, letterSpacing: 0 }}>{t.dailyHistory}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {dataPoints.slice(-5).reverse().map((d: any, i: number) => {
                const kcal = caloriesData[dataPoints.length - 1 - i] || 0;
                return (
                  <Card key={i} pad={16}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 800, color: FIT.text }}>{d.label}</div>
                        <div style={{ fontSize: 11, color: FIT.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0 }}>{d.dateKey}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 18, fontWeight: 900, color: kcal > targetKcal ? FIT.fat : FIT.primary, fontFamily: FIT.mono }}>
                          {kcal} <span style={{ fontSize: 10 }}>KCAL</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <TabBar active="stats" onTab={onTab} labels={{ home: t.home, diary: t.diary, stats: t.stats, profile: t.profile }} />
    </Phone>
  );
}

function PremiumChart({ data, labels, color, target }: { data: number[]; labels: string[]; color: string; target: number }) {
  const max = Math.max(...data, target, 1000) * 1.2;
  const height = 120;
  const width = 300;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - (v / max) * height}`).join(' ');
  const targetY = height - (target / max) * height;

  return (
    <div style={{ width: '100%' }}>
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Target Line */}
        <line 
          x1="0" y1={targetY} x2={width} y2={targetY} 
          stroke={FIT.fat} 
          strokeWidth="1.5" 
          strokeDasharray="4 4" 
          opacity="0.4"
        />

        <path d={`M 0,${height} L ${points} L ${width},${height} Z`} fill="url(#chartGrad)" />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
          d={`M ${points}`}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
        {labels.filter((_, i) => labels.length < 8 || i % 2 === 0).map((l, i) => (
          <span key={i} style={{ fontSize: 9, color: FIT.textMuted, fontWeight: 800, textTransform: 'uppercase' }}>{l}</span>
        ))}
      </div>
    </div>
  );
}

function ActivityDonut({ activities, t }: { activities: any[]; t: any }) {
  const mix = useMemo(() => {
    const counts: Record<string, { kcal: number, amount: number, unit: string }> = {};
    activities.forEach(a => {
      const label = a.label || t.other;
      if (!counts[label]) counts[label] = { kcal: 0, amount: 0, unit: a.unit };
      counts[label].kcal += (a.kcalBurned || 0);
      counts[label].amount += (a.value || 0);
    });
    return Object.entries(counts).sort((a, b) => b[1].kcal - a[1].kcal).slice(0, 4);
  }, [activities, t]);

  if (mix.length === 0) return <div style={{ fontSize: 14, color: FIT.textMuted }}>{t.noData}</div>;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
       <div style={{ width: 100, height: 100, borderRadius: 50, border: '8px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: FIT.text }}>{mix.length}</div>
            <div style={{ fontSize: 8, color: FIT.textMuted, fontWeight: 800, textTransform: 'uppercase' }}>Types</div>
          </div>
       </div>
       <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {mix.map(([label, data], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
               <div style={{ width: 10, height: 10, borderRadius: 3, background: ACTIVITY_COLORS[i % ACTIVITY_COLORS.length] }} />
               <div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: FIT.text }}>
                 {label} <span style={{ fontSize: 11, color: FIT.textMuted, fontWeight: 500, marginLeft: 4 }}>({data.amount} {data.unit})</span>
               </div>
               <div style={{ fontSize: 13, fontWeight: 800, color: FIT.text, fontFamily: FIT.mono }}>{data.kcal}</div>
            </div>
          ))}
       </div>
    </div>
  );
}
