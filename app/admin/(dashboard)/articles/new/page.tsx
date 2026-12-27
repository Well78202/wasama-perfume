import { requireAdmin } from "@/lib/admin-auth";
import ArticleForm from "../ArticleForm";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  await requireAdmin();
  return <ArticleForm />;
}
