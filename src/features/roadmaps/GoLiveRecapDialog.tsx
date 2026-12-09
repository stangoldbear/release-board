import { useState } from 'react';
import { Rocket, X } from 'lucide-react';
import type { ProjectChanges, ProjectWithEnd } from '../../domain/projects';
import { projectColorOf } from '../../domain/roadmapConfig';
import type { Project, RoadmapConfig } from '../../domain/types';
import { Button } from '../../shared/ui/Button';
import { Dialog } from '../../shared/ui/Dialog';
import { DATE_MAX, FIELD_CLASS } from '../../shared/ui/field';
import { taskColorStyle } from '../../themes';
import { isIsoDate } from '../../utils/dateUtils';
import { ProjectStatusMark } from './projectUi';

interface GoLiveRecapDialogProps {
  projects: readonly ProjectWithEnd[];
  config: RoadmapConfig;
  onChange: (projectId: string, changes: ProjectChanges) => void;
  onOpenProject: (project: Project) => void;
  onClose: () => void;
}

function GoLiveRow({
  project,
  config,
  onChange,
  onOpenProject,
}: {
  project: ProjectWithEnd;
  config: RoadmapConfig;
  onChange: (projectId: string, changes: ProjectChanges) => void;
  onOpenProject: (project: Project) => void;
}) {
  const [note, setNote] = useState(project.goLiveNote ?? '');
  const colorId = projectColorOf(project, config);

  const commitNote = () => {
    const trimmed = note.trim();
    const current = project.goLiveNote ?? '';
    if (trimmed !== current) {
      onChange(project.id, { goLiveNote: trimmed || null });
    }
  };

  return (
    <tr className="border-b border-line last:border-b-0">
      <td className="py-2 pr-3 align-top">
        <div className="flex items-start gap-2">
          <span
            aria-hidden="true"
            style={taskColorStyle(colorId)}
            className="mt-1 block h-3.5 w-1.5 shrink-0 rounded-xs border"
          />
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="cursor-pointer text-left text-sm font-semibold hover:underline"
            >
              {project.title}
            </button>
            <div className="text-xs text-fg-muted">
              <ProjectStatusMark status={project.status} />
            </div>
          </div>
        </div>
      </td>
      <td className="py-2 pr-3 align-top">
        <div className="flex items-center gap-1">
          <input
            type="date"
            aria-label={`Data go-live di ${project.title}`}
            max={DATE_MAX}
            value={project.goLiveDate ?? ''}
            onChange={(event) => {
              const value = event.target.value;
              if (value === '') {
                onChange(project.id, { goLiveDate: null });
              } else if (isIsoDate(value)) {
                onChange(project.id, { goLiveDate: value });
              }
            }}
            className={`${FIELD_CLASS} w-40 py-1 text-xs`}
          />
          {project.goLiveDate && (
            <Button
              size="icon"
              variant="ghost"
              aria-label={`Rimuovi data go-live di ${project.title}`}
              title="Rimuovi data go-live"
              onClick={() => onChange(project.id, { goLiveDate: null })}
              className="h-7 w-7 shrink-0 p-1"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>
      </td>
      <td className="py-2 align-top">
        <input
          type="text"
          aria-label={`Note go-live di ${project.title}`}
          maxLength={500}
          placeholder="Note go-live…"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          onBlur={commitNote}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.currentTarget.blur();
            }
          }}
          className={`${FIELD_CLASS} py-1 text-xs`}
        />
      </td>
    </tr>
  );
}

/**
 * Recap list of go-live dates and notes across all projects, directly editable.
 */
export function GoLiveRecapDialog({
  projects,
  config,
  onChange,
  onOpenProject,
  onClose,
}: GoLiveRecapDialogProps) {
  const sorted = [...projects].sort((a, b) => {
    if (a.goLiveDate && b.goLiveDate) {
      return a.goLiveDate.localeCompare(b.goLiveDate) || a.title.localeCompare(b.title);
    }
    if (a.goLiveDate) return -1;
    if (b.goLiveDate) return 1;
    return a.title.localeCompare(b.title);
  });

  const withDateCount = projects.filter((p) => Boolean(p.goLiveDate)).length;

  return (
    <Dialog
      title="Date di go-live per progetto"
      description={`${withDateCount} ${withDateCount === 1 ? 'progetto' : 'progetti'} con data impostata su ${projects.length}`}
      icon={
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-strong text-fg">
          <Rocket className="h-4 w-4" aria-hidden="true" />
        </div>
      }
      onClose={onClose}
      className="max-w-4xl"
      footer={<Button onClick={onClose}>Chiudi</Button>}
    >
      {sorted.length === 0 ? (
        <p className="text-sm text-fg-muted">Nessun progetto nella roadmap.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line-strong text-xs font-semibold tracking-wide text-fg-muted uppercase">
                <th className="pb-2 pr-3">Progetto</th>
                <th className="pb-2 pr-3">Data go-live</th>
                <th className="pb-2">Note</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((project) => (
                <GoLiveRow
                  key={`${project.id}-${project.goLiveNote ?? ''}`}
                  project={project}
                  config={config}
                  onChange={onChange}
                  onOpenProject={(p) => {
                    onClose();
                    onOpenProject(p);
                  }}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Dialog>
  );
}
