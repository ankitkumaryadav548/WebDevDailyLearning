import {cookies} from "next/headers"

export async function Session(){
    const cookiesStore = await cookies();
    cookiesStore.delete("session");
}