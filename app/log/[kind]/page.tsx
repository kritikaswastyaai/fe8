import StubScreen from "@/components/StubScreen";

export default async function LogPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  return <StubScreen title={`Log: ${kind}`} ticket="FE-09" />;
}
