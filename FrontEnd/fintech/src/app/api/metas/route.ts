import proxy from "@/app/lib/proxy";

export async function GET(){
    return proxy("/api/meta")
}

export async function POST(request : Request){
    const body = await request.text()
    return proxy("/api/meta", {method : "POST", headers : {"Content-Type" : "application/json"}, body})
}

