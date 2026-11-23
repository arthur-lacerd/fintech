import proxy from "@/app/lib/proxy";

export async function GET(request : Request) {
    const { searchParams } = new URL(request.url);
    const idUsuario = searchParams.get("idUsuario");
    if (idUsuario != null){
        return proxy (`/api/movimentacao?idUsuario=${idUsuario}`)
    }
    
    return proxy ("/api/movimentacao")
}

export  async function POST(request : Request){
    const body = await request.text()

    return proxy ("/api/movimentacao",
        {
        method : "POST", headers: {"Content-Type": "application/json"}, body
        } 
    )

    
}