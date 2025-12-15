"use client";

import { authClient } from "@/lib/auth-client";

export default function Login() {

    const signIn = async () => {
        await authClient.signIn.social({
            provider: "github",
        });
    };

    return (
        <div>
            Login

            <button onClick={signIn}>Login</button>
        </div>
    );
}