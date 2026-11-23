import proxy from "@/app/lib/proxy";

type Params = { params : Promise<{id : string}>}

export async function GET(request : Request, {params} : Params){
    const {id} = await params;

    return proxy(`/api/usuario/${id}`)

}

export async function PUT(request : Request, {params} : Params) {
    const {id} =  await params;
    const body = await request.text()

    return proxy(`/api/usuario/${id}`,{method:"PUT", headers:{"Content-Type":"application/json"}, body})

    
}


export async function DELETE(request : Request, {params} : Params){
    const {id} = await params;

    return proxy(`/api/usuario/${id}`,{method:"DELETE"})
}