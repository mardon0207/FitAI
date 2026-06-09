import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';
import type { Profile, Goal, ActivityLevel, Gender } from '@fit/shared-types';

type ProfileRole = 'user' | 'admin';
type EditableProfilePatch = Omit<Partial<ProfileState>, 'role'>;

interface ProfileState extends Profile {
  role?: ProfileRole;
  hasCompletedQuiz: boolean;
  updateProfile: (p: EditableProfilePatch) => void;
  pullFromSupabase: () => Promise<void>;
  pushToSupabase: () => Promise<void>;
  reset: () => void;
}

const GENDERS: readonly Gender[] = ['male', 'female'];
const GOALS: readonly Goal[] = ['lose', 'maintain', 'gain'];
const ACTIVITY_LEVELS: readonly ActivityLevel[] = [
  'sedentary',
  'light',
  'moderate',
  'active',
  'very_active',
  'low',
  'medium',
  'high',
];
const ROLES: readonly ProfileRole[] = ['user', 'admin'];

function asGender(value: string | null, fallback: Gender): Gender {
  return GENDERS.includes(value as Gender) ? (value as Gender) : fallback;
}

function asGoal(value: string | null, fallback: Goal): Goal {
  return GOALS.includes(value as Goal) ? (value as Goal) : fallback;
}

function asActivityLevel(value: string | null, fallback: ActivityLevel): ActivityLevel {
  return ACTIVITY_LEVELS.includes(value as ActivityLevel) ? (value as ActivityLevel) : fallback;
}

function asRole(value: string | null): ProfileRole {
  return ROLES.includes(value as ProfileRole) ? (value as ProfileRole) : 'user';
}

export const useProfile = create<ProfileState>()(
  persist(
    (set, get) => ({
      hasCompletedQuiz: false,
      name: '',
      email: '',
      gender: 'male',
      birthDate: '1990-01-01',
      height: 175,
      weight: 70,
      goal: 'maintain',
      activityLevel: 'moderate',
      age: 30,
      targetKcal: 2000,
      targetProtein: 150,
      targetCarbs: 200,
      targetFat: 65,
      photoUrl: null,
      role: 'user',

      updateProfile: (p) => {
        set((state) => {
          const next = { ...state, ...p };
          if (p.age !== undefined) {
            const year = new Date().getFullYear() - p.age;
            next.birthDate = `${year}-01-01`;
          }
          return next;
        });
        get().pushToSupabase();
      },

      pullFromSupabase: async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;

        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (data && !error) {
          const birthDate = data.birth_date || get().birthDate;
          const age = birthDate ? Math.floor((new Date().getTime() - new Date(birthDate).getTime()) / (1000 * 60 * 60 * 24 * 365.25)) : get().age;
          
          set({
            name: data.full_name || session.user.user_metadata?.full_name || get().name,
            email: session.user.email || '',
            gender: asGender(data.gender, get().gender),
            birthDate,
            age,
            height: Number(data.height) || get().height,
            weight: Number(data.weight) || get().weight,
            goal: asGoal(data.goal, get().goal),
            activityLevel: asActivityLevel(data.activity_level, get().activityLevel),
            photoUrl: data.photo_url || get().photoUrl,
            role: asRole(data.role),
            hasCompletedQuiz: true,
          });
        }
      },

      pushToSupabase: async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;

        const s = get();
        await supabase.from('profiles').upsert({
          id: session.user.id,
          full_name: s.name,
          gender: s.gender,
          birth_date: s.birthDate,
          height: s.height,
          weight: s.weight,
          goal: s.goal,
          activity_level: s.activityLevel,
          photo_url: s.photoUrl,
          updated_at: new Date().toISOString(),
        });
      },

      reset: () => {
        set({
          hasCompletedQuiz: false,
          name: '',
          email: '',
          gender: 'male',
          birthDate: '1990-01-01',
          age: 30,
          height: 175,
          weight: 70,
          goal: 'maintain',
          activityLevel: 'moderate',
          targetKcal: 2000,
          targetProtein: 150,
          targetCarbs: 200,
          targetFat: 65,
          photoUrl: null,
          role: 'user',
        });
      },
    }),
    { name: 'fit-profile' }
  )
);
