import type { ComponentType, SVGProps } from 'react';
import {
  Calculator,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CirclePause,
  Lightbulb,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PROJECT_STATUS_LABELS } from '../../domain/projects';
import type { ProjectStatus } from '../../domain/types';
import { MainLevelIcon, TeamLevelIcon, TitlesLevelIcon } from './levelIcons';

/** A shape for each state, so that the color of a project is never the only cue. */
export const PROJECT_STATUS_ICONS: Record<ProjectStatus, LucideIcon> = {
  idea: Lightbulb,
  estimated: Calculator,
  planned: CircleDashed,
  in_progress: CircleDot,
  completed: CircleCheck,
  on_hold: CirclePause,
};

/** Plural labels, agreeing with "progetti". */
export const PROJECT_STATUS_PLURALS: Record<ProjectStatus, string> = {
  idea: 'Idee',
  estimated: 'Stimati',
  planned: 'Pianificati',
  in_progress: 'In corso',
  completed: 'Completati',
  on_hold: 'In pausa',
};

/** The state of a project: its shape and, unless `iconOnly`, its name. */
export function ProjectStatusMark({
  status,
  iconOnly = false,
}: {
  status: ProjectStatus;
  iconOnly?: boolean;
}) {
  const Icon = PROJECT_STATUS_ICONS[status];
  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      {!iconOnly && PROJECT_STATUS_LABELS[status]}
    </span>
  );
}

/**
 * How much a row of the roadmap shows of its project: the title alone, the people who work on it
 * in thin rows, or the same people in roomier rows with their names on the bars, to adjust them.
 */
export type DetailLevel = 'titles' | 'main' | 'team';

export const DETAIL_LEVELS: readonly {
  id: DetailLevel;
  label: string;
  title: string;
  /** Two thin bars, three thin ones, three thick ones: the icon of the level, on the roadmap and on each project. */
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  rows: 1 | 2 | 3;
}[] = [
  {
    id: 'titles',
    label: 'Solo titoli',
    title: 'Il titolo di ogni progetto, e nulla più',
    icon: TitlesLevelIcon,
    rows: 1,
  },
  {
    id: 'main',
    label: 'Info principali',
    title: 'Sotto il titolo una riga sottile per ogni persona che lavora al progetto',
    icon: MainLevelIcon,
    rows: 2,
  },
  {
    id: 'team',
    label: 'Team',
    title:
      'Una riga più alta per ogni persona, con nome e giorni sulla barra: per spostare e allungare il lavoro',
    icon: TeamLevelIcon,
    rows: 3,
  },
];
