import { env } from "cloudflare:workers";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { isOwner } from "@/lib/owner";
export async function POST(request:Request){const user=await getChatGPTUser();if(!user)return Response.json({error:"请先登录"},{status:401});if(!isOwner(user.email))return Response.json({error:"无权限"},{status:403});const data=await request.formData(),file=data.get("file");if(!(file instanceof File))return Response.json({error:"请选择文件"},{status:400});const privateFile=data.get("visibility")==="owner",key=`${privateFile?"private":"public"}/${crypto.randomUUID()}-${file.name}`;await env.MEDIA.put(key,file.stream(),{httpMetadata:{contentType:file.type}});return Response.json({key,name:file.name,size:file.size})}
