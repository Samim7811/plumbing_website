import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
export const runtime="nodejs";
export async function GET(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)return NextResponse.json({projects:[]});const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});const {data,error}=await db.from("plumbing_projects").select("id,title,category,description,location,image_url,completed_at").eq("published",true).order("created_at",{ascending:false});if(error){console.error("Project gallery load:",error.message);return NextResponse.json({error:"Project gallery is not configured yet."},{status:503})}return NextResponse.json({projects:data||[]})}
