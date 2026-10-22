import { UpdateProjectForm } from "@/app/(default)/(project)/projects/_components/update-project-form";
import { Modal } from "../../_components/modal";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { id } = await params;

  return (
    <Modal title="プロジェクトを編集">
      <UpdateProjectForm id={id} />
    </Modal>
  );
}
