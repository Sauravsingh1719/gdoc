import dbConnect from "@/lib/dbConnect";
import RentAgreementModel from "@/model/RentAgreement";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const { id } = await params;
        const doc = await RentAgreementModel.findById(id);
        if (!doc) return NextResponse.json({ message: "Not found" }, { status: 404 });
        return NextResponse.json(doc, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Error fetching" }, { status: 500 });
    }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        const body = await req.json();
        await dbConnect();
        const { id } = await params;
        const updatedDoc = await RentAgreementModel.findByIdAndUpdate(
            id, 
            { $set: body }, 
            { new: true, runValidators: true }
        );
        if (!updatedDoc) return NextResponse.json({ message: "Not found" }, { status: 404 });
        return NextResponse.json(updatedDoc, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const { id } = await params;
        const deletedDoc = await RentAgreementModel.findByIdAndDelete(id);
        if (!deletedDoc) return NextResponse.json({ message: "Not found" }, { status: 404 });
        return NextResponse.json({ message: "Deleted successfully" }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Error deleting" }, { status: 500 });
    }
}