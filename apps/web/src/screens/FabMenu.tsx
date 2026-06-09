// Quick-log menu shown when user taps the + FAB in the tab bar.

import { useNavigate } from 'react-router-dom';
import { IconBadge, Phone } from '@/design/primitives';
import { Icon, type IconName } from '@/design/Icon';
import { FIT } from '@/design/tokens';
import { useT } from '@/stores/prefs';

interface FabItem {
  icon: IconName;
  name: string;
  desc: string;
  color: string;
  route: string;
}

export function FabMenu() {
  const navigate = useNavigate();
  const t = useT();

  const items: FabItem[] = [
    { icon: 'search', name: t.searchFood, desc: t.searchPlaceholder, color: FIT.primary, route: '/search' },
    { icon: 'grid', name: t.compose, desc: t.composerSearchSub, color: FIT.protein, route: '/composer' },
    { icon: 'barcode', name: t.barcode, desc: t.barcode, color: FIT.carbs, route: '/barcode' },
    { icon: 'edit', name: t.addManual, desc: t.manual, color: FIT.fat, route: '/manual' },
  ];

  return (
    <Phone>
      <div
        onClick={() => navigate(-1)}
        style={{
          flex: 1, 
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '20px 20px 140px',
          background: 'rgba(250, 251, 252, 0.95)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div style={{
          fontSize: 12, color: FIT.primary, fontWeight: 800,
          textTransform: 'uppercase', letterSpacing: 0, marginBottom: 16, textAlign: 'center',
        }}>
          {t.extraOptions}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map((it) => (
            <button
              type="button"
              key={it.name}
              onClick={(e) => {
                e.stopPropagation();
                navigate(it.route);
              }}
              style={{
                display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px', 
                background: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: 16, cursor: 'pointer',
                textAlign: 'left', width: '100%',
                transition: 'transform 0.2s',
                boxShadow: FIT.shadowSm,
              }}
            >
              <IconBadge icon={it.icon} color={it.color} size={52} radius={14} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: FIT.text }}>{it.name}</div>
                <div style={{ fontSize: 13, color: FIT.textMuted, marginTop: 4, fontWeight: 500 }}>{it.desc}</div>
              </div>
              <Icon name="chevron" size={18} color={FIT.textMuted} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Close"
          style={{
            position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
            width: 64, height: 64, borderRadius: 32, background: FIT.primary,
            boxShadow: FIT.shadowMd, border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 100,
          }}
        >
          <Icon name="close" size={28} color="#fff" strokeWidth={3} />
        </button>
      </div>
    </Phone>
  );
}
