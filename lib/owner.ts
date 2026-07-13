import { notFound } from "next/navigation";
import { requireChatGPTUser, type ChatGPTUser } from "@/app/chatgpt-auth";
export function isOwner(email:string){const owner=process.env.OWNER_EMAIL?.trim().toLowerCase();return Boolean(owner)&&email.trim().toLowerCase()===owner}
export async function requireOwner(returnTo:string):Promise<ChatGPTUser>{const user=await requireChatGPTUser(returnTo);if(!isOwner(user.email))notFound();return user}
