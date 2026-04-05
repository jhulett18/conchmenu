import MenuPageClient from "./MenuPageClient";

export default async function MenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <MenuPageClient slug={slug} />;
}
