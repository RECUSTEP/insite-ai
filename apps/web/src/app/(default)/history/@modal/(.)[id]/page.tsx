import { HistoryDetail } from "../../[id]/_components/history-detail";
import { Modal } from "./_components/modal";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export const runtime = "nodejs";

export default async function Page({ params }: Props) {
  const { id } = await params;

  return (
    <Modal title="利用履歴">
      <HistoryDetail id={id} />
    </Modal>
  );
}
