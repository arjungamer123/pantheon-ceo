"use server";

import {
  updateAgentStatus,
  updateInitiativeStatus,
  updateTaskStatus,
  createTask,
  createDecision,
  createInitiative,
  approveDecision,
  rejectDecision,
  logActivity,
} from "@/lib/queries";
import { revalidatePath } from "next/cache";

export async function actionUpdateAgentStatus(formData: FormData) {
  const id = formData.get("id") as string;
  const status = formData.get("status") as string;
  updateAgentStatus(id, status);
  logActivity(id, "status_change", `Agent status changed to ${status}`);
  revalidatePath("/");
  revalidatePath("/agents");
}

export async function actionUpdateInitiativeStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = formData.get("status") as string;
  updateInitiativeStatus(id, status);
  logActivity("zeus", "initiative_update", `Initiative #${id} status changed to ${status}`);
  revalidatePath("/");
  revalidatePath("/initiatives");
}

export async function actionUpdateTaskStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = formData.get("status") as string;
  updateTaskStatus(id, status);
  logActivity("zeus", "task_update", `Task #${id} status changed to ${status}`);
  revalidatePath("/");
  revalidatePath("/tasks");
}

export async function actionCreateTask(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const initiativeId = formData.get("initiative_id") ? Number(formData.get("initiative_id")) : null;
  const assignedTo = (formData.get("assigned_to") as string) || null;
  const priority = (formData.get("priority") as string) || "medium";
  createTask(title, description, initiativeId, assignedTo, priority);
  logActivity("zeus", "task_created", `Task created: ${title}`);
  revalidatePath("/");
  revalidatePath("/tasks");
}

export async function actionCreateInitiative(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const owner = (formData.get("owner") as string) || "zeus";
  const priority = (formData.get("priority") as string) || "medium";
  createInitiative(title, description, owner, priority);
  logActivity("zeus", "initiative_created", `Initiative created: ${title}`);
  revalidatePath("/");
  revalidatePath("/initiatives");
}

export async function actionCreateDecision(formData: FormData) {
  const title = formData.get("title") as string;
  const rationale = formData.get("rationale") as string;
  const decidedBy = (formData.get("decided_by") as string) || "zeus";
  const requiresApproval = formData.get("requires_approval") === "1";
  createDecision(title, rationale, decidedBy, requiresApproval);
  logActivity(decidedBy, "decision_proposed", `Decision proposed: ${title}`);
  revalidatePath("/");
  revalidatePath("/decisions");
}

export async function actionApproveDecision(formData: FormData) {
  const id = Number(formData.get("id"));
  const approvedBy = (formData.get("approved_by") as string) || "arjun";
  approveDecision(id, approvedBy);
  logActivity("zeus", "decision_approved", `Decision #${id} approved by ${approvedBy}`);
  revalidatePath("/");
  revalidatePath("/decisions");
}

export async function actionRejectDecision(formData: FormData) {
  const id = Number(formData.get("id"));
  const rejectedBy = (formData.get("approved_by") as string) || "arjun";
  rejectDecision(id, rejectedBy);
  logActivity("zeus", "decision_rejected", `Decision #${id} rejected by ${rejectedBy}`);
  revalidatePath("/");
  revalidatePath("/decisions");
}
