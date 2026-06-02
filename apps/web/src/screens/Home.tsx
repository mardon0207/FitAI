import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { Phone, TabBar, Card, MultiRing } from '@/design/primitives';
import { Icon, type IconName } from '@/design/Icon';
import { AnimatedNumber } from '@/design/AnimatedNumber';
import { FIT } from '@/design/tokens';
import { useT, usePrefs } from '@/stores/prefs';
import { useTabNav } from '@/hooks/useTabNav';
import { useDiary } from '@/stores/diary';
import { todayYmd } from '@/data/date';
import { useProfile } from '@/stores/profile';

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export function HomeScreen() {
  const t = useT();
  const lang = usePrefs((s) => s.lang);
  const onTab = useTabNav();
  const navigate = useNavigate();
  
  const targetKcal = useProfile((s) => s.targetKcal);
  const targetProtein = useProfile((s) => s.targetProtein);
  const targetCarbs = useProfile((s) => s.targetCarbs);
  const targetFat = useProfile((s) => s.targetFat);
  const profileName = useProfile((s) => s.name) || 'Aziz';
  const photoUrl = useProfile((s) => s.photoUrl);
  
  const entries = useDiary((s) => s?.entries) || [];
  const water = useDiary((s) => s?.water) || [];
  const stepsRecords = useDiary((s) => s?.steps) || [];
  const weightRecords = useDiary((s) => s?.weight) || [];
  const allActivities = useDiary((s) => s.activities || []);

  const ymd = todayYmd();
  
  const waterMl = useMemo(
    () => water.filter((w) => w && w.date === ymd).reduce((sum, w) => sum + (w.ml || 0), 0),
    [water, ymd],
  );
  const steps = useMemo(
    () => stepsRecords.find((x) => x && x.date === ymd)?.steps ?? 0,
    [stepsRecords, ymd],
  );
  const weightLatest = useMemo(() => {
    if (!Array.isArray(weightRecords)) return 75.2;
    const sorted = [...weightRecords].filter(Boolean).sort((a, b) => b.addedAt - a.addedAt);
    return sorted[0]?.kg ?? 75.2;
  }, [weightRecords]);

  const burnedKcalTotal = useMemo(() => 
    allActivities.filter(x => x.date === ymd).reduce((sum, x) => sum + (x.kcalBurned || 0), 0),
    [allActivities, ymd]
  );

  const today = useMemo(() => {
    const todays = entries.filter((e) => e.date === ymd);
    const kcal = todays.reduce((s, e) => s + e.kcal, 0);
    const p = todays.reduce((s, e) => s + e.protein, 0);
    const c = todays.reduce((s, e) => s + e.carbs, 0);
    const f = todays.reduce((s, e) => s + e.fat, 0);
    return { kcal, p, c, f };
  }, [entries, ymd]);

  const pct = (x: number, y: number) => (y > 0 ? Math.min(1, x / y) : 0);
  const remainingKcal = Math.max(0, targetKcal - today.kcal);

  const hh = new Date().getHours();
  const greet = hh < 12 ? t.goodMorning : hh < 17 ? t.goodAfternoon : t.goodEvening;
  
  // Custom date formatting for the header
  const dateLabel = new Intl.DateTimeFormat(lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-US', { 
    day: 'numeric', month: 'long', weekday: 'long' 
  }).format(new Date());

  return (
    <Phone>
      {/* Header Section */}
      <div style={{ padding: '12px 24px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: FIT.textMuted, marginBottom: 4 }}>
            {dateLabel.replace(',', '').toLowerCase()}
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: FIT.text, letterSpacing: -0.5 }}>
            {greet}, <span style={{ color: FIT.primary }}>{profileName.split(' ')[0]}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <motion.button whileTap={{ scale: 0.9 }} style={{ background: 'none', border: 'none', color: FIT.textMuted, padding: 8 }}>
            <Icon name="bell" size={22} />
          </motion.button>
          <motion.div
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/profile')}
            style={{
              width: 48, height: 48, borderRadius: 16,
              border: `2px solid ${FIT.primary}`,
              overflow: 'hidden', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: '#ECFDF5'
            }}
          >
            {photoUrl ? (
              <img 
                src={photoUrl} 
                alt="Profile" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ fontSize: 16, fontWeight: 800, color: FIT.primary }}>
                {profileName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 100px' }}>
        <div data-fit-stagger>
          {/* Main Activity Card */}
          <motion.div variants={itemVariants} style={{ marginBottom: 20 }}>
            <Card pad={24}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <MultiRing
                  size={160}
                  rings={[
                    { progress: pct(today.kcal, targetKcal), color: FIT.primary },
                    { progress: pct(today.p, targetProtein), color: FIT.protein },
                    { progress: pct(today.c, targetCarbs), color: FIT.carbs },
                  ]}
                >
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: FIT.text, fontFamily: FIT.mono }}>
                      <AnimatedNumber value={today.kcal} />
                    </div>
                    <div style={{ fontSize: 12, color: FIT.textMuted, fontWeight: 600 }}>
                      {t.kcal}
                    </div>
                  </div>
                </MultiRing>
                
                <div style={{ flex: 1, textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: FIT.textMuted, marginBottom: 4 }}>
                    {lang === 'uz' ? 'Qolgan' : t.remaining}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: FIT.primary }}>
                    <AnimatedNumber value={remainingKcal} /> {t.kcal}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 24 }}>
                <MacroItem label={t.protein} value={today.p} target={targetProtein} color={FIT.protein} />
                <MacroItem label={t.carbs} value={today.c} target={targetCarbs} color={FIT.carbs} />
                <MacroItem label={t.fat} value={today.f} target={targetFat} color={FIT.fat} />
              </div>
            </Card>
          </motion.div>

          {/* Tracker Grid */}
          <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
            <TrackerCard 
              icon="fire" label={t.sport.toUpperCase()} value={`${burnedKcalTotal} Kkal`} 
              progress={pct(burnedKcalTotal, 500)} color="#F97316" 
              onClick={() => navigate('/sport')} 
            />
            <TrackerCard 
              icon="droplet" label={t.water.toUpperCase()} value={`${Math.round(waterMl / 250)} / 8 stakan`} 
              progress={pct(waterMl, 2000)} color="#0EA5E9" 
              onClick={() => navigate('/water')} 
            />
            <TrackerCard 
              icon="steps" label={t.steps.toUpperCase()} value={steps.toLocaleString()} 
              subValue={`Maqsad: 10k ${Math.round(pct(steps, 10000) * 100)}%`}
              progress={pct(steps, 10000)} color="#22C55E" 
              onClick={() => navigate('/steps-input')} 
            />
            <TrackerCard 
              icon="scale" label={t.weight.toUpperCase()} value={`${weightLatest} kg`} 
              subBadge="-0.5 kg"
              color="#8B5CF6" 
              onClick={() => navigate('/weight')} 
            />
          </motion.div>

          {/* AI Advisor Card */}
          <motion.div variants={itemVariants} style={{ marginBottom: 24 }}>
            <Card pad={20} style={{ background: '#ECFDF5', border: `1px solid rgba(5, 150, 105, 0.15)`, boxShadow: 'none' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ 
                  width: 44, height: 44, borderRadius: 22, background: 'rgba(5, 150, 105, 0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: FIT.primary, flexShrink: 0
                }}>
                  <Icon name="robot" size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: '#047857', marginBottom: 4 }}>
                    {t.aiAdvisor}
                  </div>
                  <div style={{ fontSize: 14, color: '#065F46', fontWeight: 500, lineHeight: 1.5 }}>
                    {t.aiTipProtein}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      <TabBar active="home" onTab={onTab} labels={{ home: t.home, diary: t.diary, stats: t.stats, profile: t.profile }} />
    </Phone>
  );
}

interface MacroItemProps {
  label: string;
  value: number;
  target: number;
  color: string;
}

function MacroItem({ label, value, target, color }: MacroItemProps) {
  const pct = target > 0 ? Math.min(100, (value / target) * 100) : 0;
  return (
    <div>
      <div style={{ fontSize: 12, fontWeight: 600, color: FIT.textMuted, marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#F1F5F9', overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 2 }} />
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: FIT.text }}>{Math.round(value)}g</div>
      </div>
    </div>
  );
}

interface TrackerCardProps {
  icon: IconName;
  label: string;
  value: string;
  subValue?: string;
  subBadge?: string;
  progress?: number;
  color: string;
  onClick?: () => void;
}

function TrackerCard({ icon, label, value, subValue, subBadge, progress, color, onClick }: TrackerCardProps) {
  return (
    <Card pad={16} onClick={onClick} style={{ minHeight: 110 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div style={{ 
          width: 32, height: 32, borderRadius: 10, 
          background: `${color}15`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color 
        }}>
          <Icon name={icon} size={16} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 800, color: FIT.textMuted, letterSpacing: 0.8 }}>{label}</span>
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: FIT.text, marginBottom: 6 }}>{value}</div>
      {subValue && (
        <div style={{ fontSize: 11, fontWeight: 600, color: FIT.textMuted, marginBottom: 6 }}>
          {subValue.split(' ').map((word: string, i: number) => 
            word.includes('%') ? <span key={i} style={{ color: FIT.primary, marginLeft: 4 }}>{word}</span> : <span key={i}>{word} </span>
          )}
        </div>
      )}
      {subBadge && (
        <div style={{ 
          display: 'inline-flex', padding: '4px 8px', borderRadius: 8, 
          background: '#ECFDF5', color: FIT.primary,
          fontSize: 12, fontWeight: 700, gap: 4, alignItems: 'center'
        }}>
          <Icon name="chevronDown" size={12} style={{ transform: 'rotate(0deg)' }} /> {subBadge}
        </div>
      )}
      {progress !== undefined && (
        <div style={{ width: '100%', height: 4, borderRadius: 2, background: '#F1F5F9', overflow: 'hidden', marginTop: 8 }}>
          <div style={{ width: `${progress * 100}%`, height: '100%', background: color, borderRadius: 2 }} />
        </div>
      )}
    </Card>
  );
}
