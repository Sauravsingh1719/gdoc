import dbConnect from "@/lib/dbConnect";
import DocModel from "@/model/Document";
import { NextApiResponse } from "next";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        await dbConnect();

        if (!body.sellers?.length || !body.buyers?.length) {
            return NextResponse.json(
                { message: "At least one Seller and one Buyer are required." },
                { status: 400 }
            );
        }

        const newDoc = await DocModel.create(body);

        return NextResponse.json(
            { message: "Document created successfully", document: newDoc },
            { status: 201 }
        );

    } catch (error: any) {
        console.error('Error creating document:', error);
        return NextResponse.json(
            { message: error.message || 'Error creating document' },
            { status: 500 }
        );
    }
}

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        
        const searchParams = req.nextUrl.searchParams;
        const query = searchParams.get('q');

        let dbQuery = {};

        if (query) {
            const searchRegex = new RegExp(query, 'i');

            dbQuery = {
                $or: [
                    { entryNumber: { $regex: searchRegex } },
                    { "sellers.name": { $regex: searchRegex } },
                    { "buyers.name": { $regex: searchRegex } },
                    { bookNumber: { $regex: searchRegex } }
                ]
            };
        }

        const documents = await DocModel.find(dbQuery)
            .sort({ createdAt: -1 })
            .limit(50);

        return NextResponse.json(documents, { status: 200 });

    } catch (error: any) {
        console.error("Error fetching documents:", error);
        return NextResponse.json(
            { message: "Error fetching documents" },
            { status: 500 }
        );
    }
}