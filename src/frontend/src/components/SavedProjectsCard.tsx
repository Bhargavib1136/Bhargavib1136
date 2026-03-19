import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, FolderOpen, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Project } from "../backend.d";
import { useDeleteProject } from "../hooks/useQueries";

interface Props {
  projects: Project[];
  isLoading?: boolean;
  onLoadProject: (project: Project) => void;
}

export function SavedProjectsCard({
  projects,
  isLoading,
  onLoadProject,
}: Props) {
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();

  const handleDelete = (projectId: bigint, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteProject(projectId, {
      onSuccess: () => toast.success("Project deleted"),
      onError: () => toast.error("Failed to delete project"),
    });
  };

  return (
    <Card className="border border-border shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-[15px] font-semibold">
          Saved Projects
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div
            data-ocid="projects.loading_state"
            className="flex justify-center py-6"
          >
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        ) : projects.length === 0 ? (
          <div
            data-ocid="projects.empty_state"
            className="flex flex-col items-center gap-2 py-6 text-center px-4"
          >
            <FolderOpen className="w-8 h-8 text-muted-foreground/40" />
            <p className="text-xs text-muted-foreground">
              No saved projects yet. Run a prediction and save it.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {projects.map((project, idx) => (
              <li key={project.id.toString()}>
                <button
                  type="button"
                  data-ocid={`projects.item.${idx + 1}`}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary/50 transition-colors text-left group"
                  onClick={() => onLoadProject(project)}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-medium truncate">
                      {project.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {project.materialParameters.compositeType} ·{" "}
                      {project.materialParameters.baseMatrix}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 ml-2 shrink-0">
                    <Button
                      data-ocid={`projects.delete_button.${idx + 1}`}
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => handleDelete(project.id, e)}
                      disabled={isDeleting}
                    >
                      <Trash2 className="w-3 h-3 text-destructive" />
                    </Button>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
