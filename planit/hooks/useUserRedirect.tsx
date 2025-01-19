"use client"
import { useEffect} from "react";
import { useUserContext} from "@/context/userContext";
import { useRouter } from "next/navigation";

const useRedirect =(redirect:string)=>{
    const{userLoginStatus}=useUserContext();
    const router = useRouter();

    useEffect(() => {
        const redirectUser = async () => {
            try {
                const isLoggedUser = await userLoginStatus(); 
                console.log("isLoggedUser",isLoggedUser);
                // Assuming checkUserLoginStatus is a function that checks user login status
                if (!isLoggedUser) {
                    router.push(redirect);
                }
            } catch (error) {
                console.error("Error in redirecting user", error);
            }
        };

        redirectUser();
    }, [router, redirect, userLoginStatus]);
};
export default useRedirect;