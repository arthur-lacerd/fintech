import proxy from "@/app/lib/proxy";

export async function GET(){
    return proxy("/api/usuario")
}

export async function POST(request : Request){
    const body = await request.text()
    return proxy("/api/usuario",{method: "POST", headers:{"Content-Type":"application/json"}, body})
}
