import { env } from "cloudflare:workers";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { isOwner } from "@/lib/owner";
import { slugify,validateMutation } from "@/lib/content";
import { ensurePosts } from "@/lib/posts";
import { attachMedia } from "@/lib/media";
async function owner(){const user=await getChatGPTUser();return user&&isOwner(user.email)?user:null}
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){const user=await owner();if(!user)return Response.json({error:"无权限"},{status:403});const{id}=await params;const parsed=validateMutation(await request.json());if(!parsed.ok)return Response.json({error:parsed.error},{status:400});await ensurePosts();const v=parsed.value,result=await env.DB.prepare("UPDATE posts SET slug = ?, title = ?, excerpt = ?, body = ?, type = ?, status = ?, visibility = ?, tags = ?, featured = ?, updated_at = ? WHERE id = ? AND owner_email = ?").bind(v.slug||slugify(v.title),v.title,v.excerpt??"",v.body??"",v.type,v.status,v.visibility,JSON.stringify(v.tags??[]),v.featured?1:0,new Date().toISOString(),id,user.email).run();await attachMedia(id,v.media??[],user.email,v.videoUrl);return Response.json({ok:result.meta.changes===1})}
export async function DELETE(request:Request,{params}:{params:Promise<{id:string}>}){const user=await owner();if(!user)return Response.json({error:"无权限"},{status:403});const{id}=await params,body=await request.json();if(body.confirm!==true)return Response.json({error:"需要确认删除"},{status:400});await ensurePosts();const result=await env.DB.prepare("DELETE FROM posts WHERE id = ? AND owner_email = ?").bind(id,user.email).run();return Response.json({ok:result.meta.changes===1})}
