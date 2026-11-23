import proxy from "@/app/lib/proxy";

export async function POST(request : Request){
    const body = await request.text()

    return proxy("/api/usuario/login",{method:"POST", headers:{"Content-Type":"application/json"},body})
}