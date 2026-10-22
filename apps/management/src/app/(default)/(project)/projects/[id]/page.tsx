import { Text } from "@/components/ui/text";
import { css } from "styled-system/css";
import { VStack } from "styled-system/jsx";
import { UpdateProjectForm } from "../_components/update-project-form";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { id } = await params;

  return (
    <VStack justifyContent="center" py="8" gap="8">
      <Text as="h1" size="xl">
        プロジェクトを編集
      </Text>
      <div className={css({ minW: "md" })}>
        <UpdateProjectForm id={id} />
      </div>
    </VStack>
  );
}
