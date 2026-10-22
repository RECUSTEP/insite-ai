import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { css } from "styled-system/css";
import { HistoryDetail } from "./_components/history-detail";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export const runtime = "nodejs";

export default async function Page({ params }: Props) {
  const { id } = await params;

  return (
    <>
      <Button asChild variant="ghost" mb={4} px={2} ml={-2} color="text.secondary">
        <Link href="/history">
          <ArrowLeftIcon size={16} />
          戻る
        </Link>
      </Button>
      <Text
        as="h1"
        size="xl"
        mb={8}
        className={css({
          fontWeight: 600,
          color: "text.primary",
        })}
      >
        利用履歴
      </Text>
      <HistoryDetail id={id} />
    </>
  );
}
