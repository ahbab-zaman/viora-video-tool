import { AppShell } from "@/components/layout/AppShell";
import { getOrCreateDraftProject } from "@/actions/workspace";
import { CreateWorkspace } from "@/components/create/CreateWorkspace";

export default async function CreatePage() {
  const projectResult = await getOrCreateDraftProject();
  const projectId = projectResult.success && projectResult.data
    ? projectResult.data.id
    : null;

  return (
    <AppShell noPadding={true}>
      <CreateWorkspace projectId={projectId} conversationId={null} />
    </AppShell>
  );
}
