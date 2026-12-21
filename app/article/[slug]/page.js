import { redirect } from "next/navigation";

export default async function LegacyArticleRedirect({ params }) {
  const { slug } = await params;
  redirect(`/${encodeURIComponent(decodeURIComponent(slug))}`);
}
