import dbConnect from "@/lib/dbConnect";
import DocModel from "@/model/Document";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const getPublicIdFromUrl = (url: string) => {
  try {
    const regex = /\/(doc_shop_records\/[^/]+)\.[^.]+$/;
    const match = url.match(regex);
    return match ? match[1] : null;
  } catch (e) {
    return null;
  }
};

export async function GET(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const { id } = await params;
        const document = await DocModel.findById(id);
        if (!document) return NextResponse.json({ message: "Document not found" }, { status: 404 });
        return NextResponse.json(document, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: "Error fetching document" }, { status: 500 });
    }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        const body = await req.json();
        await dbConnect();
        const { id } = await params;
        const updatedDoc = await DocModel.findByIdAndUpdate(id, { $set: body }, { new: true, runValidators: true });
        if (!updatedDoc) return NextResponse.json({ message: "Document not found" }, { status: 404 });
        return NextResponse.json({ message: "Document updated successfully", document: updatedDoc }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message || "Error updating document" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const { id } = await params;

        const docToDelete = await DocModel.findById(id);
        if (!docToDelete) {
            return NextResponse.json({ message: "Document not found" }, { status: 404 });
        }

        const allPhotos = [
            ...(docToDelete.sellers || []).map((p: any) => p.photoUrl),
            ...(docToDelete.buyers || []).map((p: any) => p.photoUrl),
            ...(docToDelete.witnesses || []).map((p: any) => p.photoUrl),
        ].filter((url) => url && url.includes('cloudinary'));

        const deletePromises = allPhotos.map((url) => {
            const publicId = getPublicIdFromUrl(url);
            if (publicId) {
                return cloudinary.uploader.destroy(publicId);
            }
        });
        await Promise.all(deletePromises);

        await DocModel.findByIdAndDelete(id);

        return NextResponse.json({ message: "Document and images deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Error:", error);
        return NextResponse.json({ message: "Error deleting document" }, { status: 500 });
    }
}