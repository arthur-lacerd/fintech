import { RequestInit } from "next/dist/server/web/spec-extension/request";

const API_URL = process.env.API_URL;

export default async function proxy(path : string, init? : RequestInit) {
    try{
        
        const response = await fetch(`${API_URL}${path}`, {...init, cache : "no-store"})

        if (response.status === 204){
            return new Response(null, {status: 204})
        }
        
        const body = await response.text()

        return new Response(body, {
            status: response.status, // repassa o status original (200, 201, 400, 404...)
            headers: { "Content-Type": "application/json" },
        });

    } catch {
         return Response.json({ message: "Backend indisponível" }, { status: 502 });
    }
    
}