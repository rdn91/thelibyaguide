import type { Sight, SightProfile } from '@/lib/types';
import { PROFILES_WEST } from './profilesWest';
import { PROFILES_EAST_SOUTH } from './profilesEastSouth';

export const SIGHT_PROFILES: Record<string, SightProfile> = {
  ...PROFILES_WEST,
  ...PROFILES_EAST_SOUTH,
};

export function getSightProfile(sight: Sight): SightProfile {
  return (
    SIGHT_PROFILES[sight.slug] ?? {
      taglineEn: sight.summaryEn,
      taglineAr: sight.summaryAr,
      theme:
        sight.category === 'desert'
          ? 'sahara'
          : sight.category === 'mountains'
            ? 'cedar'
            : sight.category === 'coastal'
              ? 'mediterranean'
              : 'limestone',
      quickStats: [
        { label: 'Region', value: sight.region },
        { label: 'Best season', value: sight.bestSeasonEn },
      ],
      storyEn: [sight.summaryEn],
      itineraryTitle: 'How a visit unfolds',
      itinerarySteps: [],
      customTipsEn: [],
      pairWithSlugs: [],
      pairNoteEn: '',
    }
  );
}
