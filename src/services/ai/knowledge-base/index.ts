import { KnowledgeBaseRepository, KBData } from "@/repositories/knowledgebase.repository";
import { generateEmbedding } from "@/services/ai/core/gemini-service";

interface UpdateKnowledgeData extends Partial<KBData> {
  id: string;
}

export async function CreateKnowledgeBaseService(data: KBData) {
  const repository = new KnowledgeBaseRepository();

  try {
    const embeddingValues = await generateEmbedding(data.answer);
    const embedding = embeddingValues.length ? `[${embeddingValues.join(",")}]` : undefined;

    await repository.create({ ...data, embedding });
    return { code: 201, status: "success", message: "Knowledge base created successfully" };
  } catch (error) {
    console.error("CreateKnowledgeBaseService Error", error);
    return { code: 500, status: "error", message: "Unable to create knowledge entry" };
  }
}

export async function GetAllKnowledgeBaseService() {
  const repository = new KnowledgeBaseRepository();

  try {
    const result = await repository.findAll();
    return { code: 200, status: "success", message: "Knowledge base fetched successfully", data: result };
  } catch (error) {
    console.error("GetAllKnowledgeBaseService Error", error);
    return { code: 500, status: "error", message: "Unable to fetch knowledge base entries" };
  }
}

export async function UpdateKnowledgeBaseService(data: UpdateKnowledgeData) {
  const repository = new KnowledgeBaseRepository();

  try {
    const existing = await repository.findById(data.id);
    if (!existing) {
      return { code: 404, status: "error", message: "Knowledge base entry not found" };
    }

    const answerText = data.answer ?? existing.answer;
    const embeddingValues = answerText ? await generateEmbedding(answerText) : [];
    const embedding = embeddingValues.length ? `[${embeddingValues.join(",")}]` : undefined;

    const { id, ...rest } = data;
    await repository.update(id, { ...rest, embedding });

    return { code: 200, status: "success", message: "Knowledge base updated successfully" };
  } catch (error) {
    console.error("UpdateKnowledgeBaseService Error", error);
    return { code: 500, status: "error", message: "Unable to update knowledge entry" };
  }
}

export async function DeleteKnowledgeBaseService(id: string) {
  const repository = new KnowledgeBaseRepository();

  try {
    await repository.delete(id);
    return { code: 200, status: "success", message: "Knowledge base deleted successfully" };
  } catch (error) {
    console.error("DeleteKnowledgeBaseService Error", error);
    return { code: 500, status: "error", message: "Unable to delete knowledge entry" };
  }
}
