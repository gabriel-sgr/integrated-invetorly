import { Link } from "react-router-dom";

export default function Dashboard() {
    return(
<div className="flex flex-col items-center justify-center h-screen bg-slate-100">
    <h1 className="text-3xl font-bold">
        Welcome to <strong>Rugoma technlogies</strong>!
    </h1><br /><br />
    <Link to="/" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Get Started
    </Link><br />
</div>
    );
}
    