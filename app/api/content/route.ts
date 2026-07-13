import { env } from "cloudflare:workers";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { isOwner } from "@/lib/owner";
import { slugify,validateMutation } from "@/lib/content";
import { ensurePosts } from "@/lib/posts";
import { attachMedia } from "@/lib/media";
async function prepare(){await ensurePosts()}
export async function GET(){const user=await getChatGPTUser();if(!user)return Response.json({error:"请先登录"},{status:401});if(!isOwner(user.email))return Response.json({error:"无权限"},{status:403});await prepare();const posts=await env.DB.prepare("SELECT id,slug,title,excerpt,body,type,status,visibility,tags,featured,created_at,updated_at FROM posts WHERE owner_email = ? ORDER BY updated_at DESC").bind(user.email).all();return Response.json(posts.results)}
export async function POST(request:Request){const user=await getChatGPTUser();if(!user)return Response.json({error:"请先登录"},{status:401});if(!isOwner(user.email))return Response.json({error:"无权限"},{status:403});const parsed=validateMutation(await request.json());if(!parsed.ok)return Response.json({error:parsed.error},{status:400});await prepare();const value=parsed.value,id=crypto.randomUUID(),now=new Date().toISOString(),slug=value.slug||slugify(value.title);await env.DB.prepare("INSERT INTO posts (id,slug,title,excerpt,body,type,status,visibility,tags,featured,owner_email,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(id,slug,value.title,value.excerpt??"",value.body??"",value.type,value.status,value.visibility,JSON.stringify(value.tags??[]),value.featured?1:0,user.email,now,now).run();await attachMedia(id,value.media??[],user.email,value.videoUrl);return Response.json({id,slug},{status:201})}
