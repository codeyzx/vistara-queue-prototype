import QueueStatusClient from "./status-client";

type PageProps = {
  params: Promise<{ queueId: string }>;
};

export default async function QueueStatusPage({ params }: PageProps) {
  const { queueId } = await params;
  return <QueueStatusClient queueId={queueId} />;
}
