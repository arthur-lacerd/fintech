import proxy from "@/app/lib/proxy";

export async function GET(request : Request){
        const { searchParams } = new URL(request.url);
        const idUsuario = searchParams.get("idUsuario");
        if (idUsuario != null){
            return proxy (`/api/categoria?idUsuario=${idUsuario}`)
        }
        
    return proxy ("/api/categoria")
}

export async function POST(request : Request){
    const body = await request.text()

    return proxy("/api/categoria", 
        {method:"POST", headers:{"Content-Type":"application/json"}, body}
    )
}
