export type PostType = "photo"|"video"|"diary"|"development"|"knowledge";
export type Visibility = "public"|"owner";
export type PostInput = { title:string; slug?:string; excerpt?:string; body?:string; type:PostType; status?:"draft"|"published"; visibility?:Visibility; tags?:string[]; featured?:boolean; media?:string[]; videoUrl?:string };
export function normalizePostInput(input:PostInput):PostInput{return{...input,status:input.status??"draft",visibility:input.type === "knowledge" ? "owner" : input.visibility??"public"}}
export function validateMutation(input:PostInput){if(!input.title?.trim())return{ok:false as const,error:"标题不能为空"};return{ok:true as const,value:normalizePostInput({...input,title:input.title.trim()})}}
export function slugify(value:string){return value.toLowerCase().trim().replace(/[^a-z0-9\u4e00-\u9fff]+/g,"-").replace(/^-|-$/g,"")||crypto.randomUUID()}
