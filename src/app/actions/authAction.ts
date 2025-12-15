"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const getSession = async () => {

    return await auth.api.getSession({
        headers: await headers()
    });
}

export const logOut = async () => {
    await auth.api.signOut({
        headers: await headers()
    });

    redirect("/");
}

export const logInWithGitHub = async () => {
    /*  This function didn't work !!! 
        have to use the client version of the method.
    */

    const data = await auth.api.signInSocial({
        body: {
            provider: "github",
        },
        headers: await headers()
    })

    console.log(data);

    redirect("/");
}