import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function AppLayout() {
    return (
        <div className="desk-bg min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-6 md:px-10 lg:px-16">
                <Outlet />
            </main>
        </div>
    );
}
