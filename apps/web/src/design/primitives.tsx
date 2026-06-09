// Shared UI primitives — Official Premium Light Theme
// Clean, professional UI components with subtle shadows and emerald accents.

import { useEffect, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { FIT } from './tokens';
import { Icon } from './Icon';
export { Icon };

// ═══════════════════════════════════════════════════════
// Phone screen wrapper
// ═══════════════════════════════════════════════════════
interface PhoneProps {
  children: ReactNode;
  bg?: string;
  height?: number | string;
  showStatus?: boolean;
  dark?: boolean;
  statusColor?: string;
  mesh?: boolean;
  stagger?: boolean;
}

export function Phone({
  children, bg = FIT.bg, height = '100dvh',
  showStatus = false, dark = false, statusColor,
  mesh = true, stagger = true,
}: PhoneProps) {
  const sc = statusColor ?? FIT.text;
  return (
    <div 
      data-fit-page 
      className={mesh ? 'mesh-gradient-bg' : undefined}
      style={{
        width: '100%', maxWidth: 430, height, background: mesh ? undefined : bg,
        position: 'relative', overflow: 'hidden',
        fontFamily: FIT.sans, color: FIT.text,
        display: 'flex', flexDirection: 'column', margin: '0 auto',
        touchAction: 'pan-y pinch-zoom',
      }}
    >
      {showStatus && (
        <div style={{
          height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '12px 22px 0', flexShrink: 0, position: 'relative', zIndex: 10,
          fontSize: 15, fontWeight: 600, color: sc,
        }}>
        </div>
      )}
      
      <div 
        style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          position: 'relative', 
          zIndex: 1,
          overflow: 'hidden'
        }}
        {...(stagger ? { 'data-fit-stagger': true } : {})}
      >
        {children}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Bottom tab bar
// ═══════════════════════════════════════════════════════
export type TabId = 'home' | 'diary' | 'add' | 'stats' | 'profile';

interface TabBarProps {
  active?: TabId;
  onTab?: (id: TabId) => void;
  labels: Record<Exclude<TabId, 'add'>, string>;
  dark?: boolean;
}

export function TabBar({ active = 'home', onTab, labels, dark = false }: TabBarProps) {
  const items: Array<{ id: TabId; icon?: 'home' | 'diary' | 'stats' | 'profile'; label?: string }> = [
    { id: 'home', icon: 'home', label: labels.home },
    { id: 'diary', icon: 'diary', label: labels.diary },
    { id: 'add' },
    { id: 'stats', icon: 'stats', label: labels.stats },
    { id: 'profile', icon: 'profile', label: labels.profile },
  ];
  return (
    <div 
      style={{
        height: 78, margin: 0, borderRadius: '20px 20px 0 0',
        background: '#FFFFFF',
        display: 'flex', alignItems: 'center',
        position: 'relative', flexShrink: 0,
        zIndex: 1000,
        borderTop: `1px solid ${FIT.border}`,
        boxShadow: '0 -8px 24px rgba(15,23,42,0.06)',
      }}
    >
      {items.map(tab => tab.id === 'add' ? (
        <div key="add" style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <div style={{
            position: 'absolute', top: -34, width: 64, height: 64, borderRadius: 32,
            background: '#FFFFFF', border: `1px solid ${FIT.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(15,23,42,0.10)',
          }}>
            <button
              type="button"
              onClick={() => onTab?.('add')}
              className="premium-gradient"
              style={{
                width: 56, height: 56, borderRadius: 28, border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
              aria-label="Quick add"
            >
              <Icon name="plus" size={28} color="#fff" strokeWidth={3} />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          key={tab.id}
          onClick={() => onTab?.(tab.id)}
          style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            cursor: 'pointer', background: 'none', border: 'none', padding: 0,
            color: active === tab.id ? FIT.primary : '#9CA3AF',
            transition: 'all 0.3s cubic-bezier(.2,.7,.3,1)',
          }}
        >
          {tab.icon && (
            <div style={{ position: 'relative' }}>
              <Icon name={tab.icon} size={24} strokeWidth={active === tab.id ? 2.5 : 1.5} color={active === tab.id ? FIT.primary : undefined} />
              {active === tab.id && (
                <div style={{ 
                  position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
                  width: 5, height: 5, borderRadius: 3, background: FIT.primary,
                }} />
              )}
            </div>
          )}
          <span style={{ 
            fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: 0, opacity: active === tab.id ? 1 : 0.7, marginTop: 2
          }}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}


// ═══════════════════════════════════════════════════════
// Top bar
// ═══════════════════════════════════════════════════════
interface TopBarProps {
  title?: string;
  subtitle?: string;
  back?: boolean;
  onBack?: () => void;
  right?: ReactNode;
  dark?: boolean;
  transparent?: boolean;
}

export function TopBar({ title, subtitle, back, onBack, right, dark, transparent }: TopBarProps) {
  return (
    <div style={{
      padding: '10px 20px 12px', display: 'flex', alignItems: 'center', gap: 12,
      background: transparent ? 'transparent' : '#FFFFFF',
      borderBottom: transparent ? 'none' : `1px solid ${FIT.border}`,
      flexShrink: 0, minHeight: 64, position: 'relative', zIndex: 10,
    }}>
      {back && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={{
            width: 40, height: 40, borderRadius: 12,
            border: `1px solid ${FIT.border}`,
            background: '#FFFFFF',
            boxShadow: FIT.shadowSm,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Icon name="back" size={20} color={FIT.text} strokeWidth={2.5} />
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 0, color: FIT.text }}>{title}</div>}
        {subtitle && <div style={{ fontSize: 13, color: FIT.textMuted, fontWeight: 500 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Button
// ═══════════════════════════════════════════════════════
export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark' | 'white' | 'premium';
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  dark?: boolean;
  style?: CSSProperties;
}

export function Button({
  children, variant = 'primary', size = 'md', full, leading, trailing,
  onClick, disabled, loading, type = 'button', dark = false, style,
}: ButtonProps) {
  const sizes: Record<NonNullable<ButtonProps['size']>, CSSProperties> = {
    sm: { height: 38, padding: '0 16px', fontSize: 14 },
    md: { height: 50, padding: '0 22px', fontSize: 15 },
    lg: { height: 58, padding: '0 26px', fontSize: 16 },
  };
  
  const variants: Record<NonNullable<ButtonProps['variant']>, CSSProperties> = {
    primary: { color: '#FFFFFF' },
    secondary: {
      background: FIT.surfaceAlt,
      color: FIT.text,
      border: `1px solid ${FIT.border}`,
    },
    ghost: { background: 'transparent', color: FIT.primary },
    danger: { background: FIT.danger, color: '#fff' },
    dark: { background: '#1A1A2E', color: '#fff' },
    white: { background: '#fff', color: FIT.text, border: `1px solid ${FIT.border}` },
    premium: { color: '#FFFFFF' },
  };
  
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={variant === 'primary' || variant === 'premium' ? 'premium-gradient' : undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        borderRadius: 14, fontWeight: 800, fontFamily: FIT.sans,
        textTransform: 'uppercase', letterSpacing: 0,
        cursor: isDisabled ? 'not-allowed' : 'pointer', border: 'none',
        transition: 'all .2s',
        width: full ? '100%' : 'auto',
        opacity: isDisabled ? 0.5 : 1,
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
    >
      {loading ? (
        <div style={{
          width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
          borderTopColor: '#fff', borderRadius: '50%',
          animation: 'fit-spin 0.6s linear infinite'
        }} />
      ) : (
        <>
          {leading}
          {children}
          {trailing}
        </>
      )}
      <style>{`
        @keyframes fit-spin { to { transform: rotate(360deg); } }
      `}</style>
    </button>
  );
}

// ═══════════════════════════════════════════════════════
// Card
// ═══════════════════════════════════════════════════════
interface CardProps {
  children: ReactNode;
  pad?: number;
  style?: CSSProperties;
  dark?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'glass' | 'outline' | 'elevated' | 'flat';
}

export function Card({ children, pad = 20, style, dark = false, onClick, variant = 'elevated' }: CardProps) {
  // Map legacy 'glass' variant to 'elevated' for backward compat
  const effectiveVariant = variant === 'glass' ? 'elevated' : variant;
  
  const variantStyles: Record<string, CSSProperties> = {
    elevated: {
      background: '#FFFFFF',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      border: '1px solid rgba(0,0,0,0.04)',
    },
    flat: {
      background: '#F1F5F9',
      border: '1px solid #E5E7EB',
    },
    outline: {
      background: 'transparent',
      border: '1px solid #E5E7EB',
    },
    default: {
      background: '#FFFFFF',
      border: '1px solid #F3F4F6',
    },
  };

  return (
    <div
      onClick={onClick}
      className={effectiveVariant === 'elevated' ? 'card-elevated' : (effectiveVariant === 'flat' ? 'card-flat' : '')}
      {...(onClick ? { 'data-fit-card': true, 'data-fit-tap': true, role: 'button' } : {})}
      style={{
        borderRadius: FIT.r.lg, padding: pad,
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        transition: 'transform 0.2s cubic-bezier(.2,.7,.3,1)',
        ...variantStyles[effectiveVariant] || variantStyles.default,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Chip / Pill
// ═══════════════════════════════════════════════════════
interface ChipProps {
  children: ReactNode;
  active?: boolean;
  color?: string;
  size?: 'sm' | 'md';
  onClick?: () => void;
  leading?: ReactNode;
  dark?: boolean;
  style?: CSSProperties;
}

export function Chip({
  children, active, color = FIT.primary, size = 'md', onClick, leading, dark = false, style,
}: ChipProps) {
  const h = size === 'sm' ? 30 : 36;
  return (
    <div
      onClick={onClick}
      style={{
        height: h, padding: '0 16px', borderRadius: 12,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: active ? color : '#F1F5F9',
        color: active ? '#FFFFFF' : '#6B7280',
        border: active ? 'none' : `1px solid #E5E7EB`,
        fontSize: size === 'sm' ? 12 : 13, fontWeight: 800,
        cursor: onClick ? 'pointer' : 'default', flexShrink: 0, whiteSpace: 'nowrap',
        transition: 'all 0.2s',
        ...style,
      }}
    >
      {leading}
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Macro bar (stacked)
// ═══════════════════════════════════════════════════════
export function MacroBar({ p = 30, c = 45, f = 25, h = 8 }: { p?: number; c?: number; f?: number; h?: number }) {
  const total = p + c + f || 1;
  return (
    <div style={{ display: 'flex', height: h, borderRadius: h / 2, overflow: 'hidden', background: '#F1F5F9', gap: 2 }}>
      <div style={{ width: `${(p / total) * 100}%`, background: FIT.protein, borderRadius: h / 2 }} />
      <div style={{ width: `${(c / total) * 100}%`, background: FIT.carbs, borderRadius: h / 2 }} />
      <div style={{ width: `${(f / total) * 100}%`, background: FIT.fat, borderRadius: h / 2 }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Ring (Apple-Watch style)
// ═══════════════════════════════════════════════════════
interface RingProps {
  size?: number;
  stroke?: number;
  progress?: number;
  color?: string;
  bgColor?: string;
  track?: number;
  children?: ReactNode;
  glow?: boolean;
}

export function Ring({
  size = 160, stroke = 16, progress = 0.6, color = FIT.primary,
  bgColor, track = 0.1, children, glow = true
}: RingProps) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const bg = bgColor ?? `${color}15`;
  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={bg} strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(progress, 1))}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.2,.7,.3,1)', filter: glow ? `drop-shadow(0 4px 8px ${color}66)` : undefined }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {children}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Multi-ring (calories + macros)
// ═══════════════════════════════════════════════════════
interface RingSpec { progress: number; color: string }

export function MultiRing({
  size = 200, rings, children,
}: { size?: number; rings: RingSpec[]; children?: ReactNode }) {
  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      {rings.map((r, i) => {
        const sw = 14;
        const diameter = size - i * (sw + 8);
        const rad = (diameter - sw) / 2;
        const c = 2 * Math.PI * rad;
        
        return (
          <svg key={i} width={size} height={size} style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
            <circle cx={size / 2} cy={size / 2} r={rad} fill="none" stroke={`${r.color}15`} strokeWidth={sw} />
            <circle
              cx={size / 2} cy={size / 2} r={rad} fill="none" stroke={r.color} strokeWidth={sw}
              strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(r.progress, 1))}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.2,.7,.3,1)', filter: `drop-shadow(0 4px 8px ${r.color}66)` }}
            />
          </svg>
        );
      })}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column',
      }}>
        {children}
      </div>
    </div>
  );
}



// ═══════════════════════════════════════════════════════
// FoodThumb
// ═══════════════════════════════════════════════════════
type Tone = 'green' | 'amber' | 'red' | 'purple' | 'blue' | 'pink' | 'neutral';

const TONES: Record<Tone, { bg: string; fg: string }> = {
  green: { bg: '#ECFDF5', fg: '#059669' },
  amber: { bg: '#FFFBEB', fg: '#D97706' },
  red: { bg: '#FEF2F2', fg: '#DC2626' },
  purple: { bg: '#F5F3FF', fg: '#7C3AED' },
  blue: { bg: '#EFF6FF', fg: '#2563EB' },
  pink: { bg: '#FDF2F8', fg: '#DB2777' },
  neutral: { bg: '#F1F5F9', fg: '#6B7280' },
};

export function IconBadge({
  icon,
  color = FIT.primary,
  size = 40,
  radius = 12,
  bg,
}: {
  icon: ComponentProps<typeof Icon>['name'];
  color?: string;
  size?: number;
  radius?: number;
  bg?: string;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: bg ?? `${color}14`,
        color,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon name={icon} size={Math.round(size * 0.48)} color={color} strokeWidth={2} />
    </div>
  );
}

export function FoodThumb({
  name, size = 48, emoji, tone = 'green', photo,
}: { name?: string | null; size?: number; emoji?: string | null; tone?: Tone; photo?: string | null | undefined }) {
  const toneColors = TONES[tone];
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [photo]);
  const initials = name ? name.slice(0, 2).toUpperCase() : '··';

  return (
    <div style={{
      width: size, height: size, borderRadius: Math.min(16, Math.max(10, size * 0.28)),
      background: toneColors.bg, color: toneColors.fg,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      fontSize: emoji ? size * 0.5 : size * 0.34, fontWeight: 800, fontFamily: FIT.sans,
      position: 'relative', overflow: 'hidden',
    }}>
      {emoji ?? initials}
      {photo && !photoFailed && (
        <img
          src={photo}
          alt=""
          loading="lazy"
          onError={() => setPhotoFailed(true)}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', borderRadius: Math.min(16, Math.max(10, size * 0.28)),
          }}
        />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Input
// ═══════════════════════════════════════════════════════
interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  type?: 'text' | 'email' | 'password' | 'number';
  right?: ReactNode;
  leading?: ReactNode;
  dark?: boolean;
  readOnly?: boolean;
}

export function Input({
  label, placeholder, value, onChange, type = 'text', right, leading, dark = false, readOnly,
}: InputProps) {
  return (
    <div style={{ position: 'relative' }}>
      {label && (
        <div style={{
          fontSize: 10, color: FIT.textMuted, marginBottom: 8,
          fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase',
        }}>{label}</div>
      )}
      <div 
        style={{
          height: 56, borderRadius: 16,
          display: 'flex', alignItems: 'center', padding: '0 18px', gap: 12,
          background: '#FFFFFF',
          border: '1px solid #E5E7EB',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        {leading}
        <input
          readOnly={readOnly}
          value={value ?? ''}
          placeholder={placeholder}
          type={type}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            fontSize: 15, fontFamily: FIT.sans, color: FIT.text,
            fontWeight: 600,
          }}
        />
        {right}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// Stat
// ═══════════════════════════════════════════════════════
export function Stat({
  value, unit, label, color, size = 'md', dark = false,
}: {
  value: string | number; unit?: string; label?: string; color?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl'; dark?: boolean;
}) {
  const sizes = {
    sm: { v: 20, u: 11, l: 11 },
    md: { v: 30, u: 14, l: 11 },
    lg: { v: 44, u: 16, l: 12 },
    xl: { v: 60, u: 18, l: 12 },
  }[size];
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{
          fontSize: sizes.v, fontWeight: 800, fontFamily: FIT.mono,
          color: color ?? FIT.text, letterSpacing: -1,
          fontVariantNumeric: 'tabular-nums',
        }}>
          {value}
        </span>
        {unit && <span style={{ fontSize: sizes.u, fontWeight: 800, color: FIT.textMuted, textTransform: 'uppercase' }}>{unit}</span>}
      </div>
      {label && (
        <div style={{ fontSize: sizes.l, color: FIT.textMuted, marginTop: 4, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
          {label}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MeshBg (stub for backward compat — renders nothing)
// ═══════════════════════════════════════════════════════
export function MeshBg({ dark }: { dark?: boolean }) {
  return null;
}
