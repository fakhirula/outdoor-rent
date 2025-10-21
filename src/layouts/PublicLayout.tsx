import Header from "@/components/header";
import Footer from "@/components/footer";
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
    return (
        <>
            <Header />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Outlet />
            </div>
            <Footer />
        </>
    )
}