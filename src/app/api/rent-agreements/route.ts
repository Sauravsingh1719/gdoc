import dbConnect from "@/lib/dbConnect";
import RentAgreementModel from "@/model/RentAgreement";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        await dbConnect();
        const newDoc = await RentAgreementModel.create(body);
        return NextResponse.json(newDoc, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        await dbConnect();
        const docs = await RentAgreementModel.find({}).sort({ createdAt: -1 }).limit(50);
        return NextResponse.json(docs, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Error fetching" }, { status: 500 });
    }
}