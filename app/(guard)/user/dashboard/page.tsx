"use client";
import { useAuth } from "@/app/auth-context";

export default function DashboardPage(){

    return <>
    Welcome to the dashboard, {useAuth().user?.name}!
    </>
}