import { useDemoLogin } from "../../hooks/auth/useLogin";
import { useContext } from "react";
import { ToastContext } from '../../context/toast-notification/ToastContext'
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function Demo() {
    const { demoLogin, isError, loggingIn} = useDemoLogin();
    const { addToast } = useContext(ToastContext);
    const navigate = useNavigate();

    const login = async () => {
        try {
            await demoLogin();
            addToast({msg: "You're logged into the demo account. Have fun!", type: "success"});
            navigate('/dashboard');
        } catch (e) {
            console.error(e);
            addToast({msg: `${e.message ?? "Error: Check console for info."}`, type: "error"});
        }
    };

    useEffect(() => {
        login();
    }, [])

    if(loggingIn) return (
        <div
            className="
                h-full bg-wiseRose5/25 flex flex-col justify-center
            "
        >
            <div
                className="
                    mx-auto flex flex-row items-center gap-6
                    w-fit
                "
            >
                <p
                    className="
                        text-3xl font-bold font-lato bg-wiseRose4 px-5 py-3 rounded-xl
                    "
                >
                    <span
                        className="

                        "
                    >
                        Demo Dashboard Loading...
                    </span>
                   
                </p>    
            </div>
        </div>
    )

    return (
        <>
        </>
    )

}