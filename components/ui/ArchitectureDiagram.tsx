"use client";

import { GeneratedDiagram } from "./GeneratedDiagram";

interface ArchitectureDiagramProps {
  projectId: string;
  isHovered?: boolean;
  isDetailed?: boolean;
  title?: string;
}

export function ArchitectureDiagram({
  projectId,
  isHovered = false,
  isDetailed = false,
  title,
}: ArchitectureDiagramProps) {
  return (
    <GeneratedDiagram projectId={projectId} isHovered={isHovered} isDetailed={isDetailed} customTitle={title} />
  );
}
