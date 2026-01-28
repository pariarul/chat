import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Message from '@/models/Message';
import { getUserFromToken } from '@/lib/auth';

export async function GET(req) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const receiverId = searchParams.get('receiverId');
        const currentUser = await getUserFromToken();

        if (!currentUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        if (!receiverId) return NextResponse.json({ error: 'Receiver ID is required' }, { status: 400 });

        const messages = await Message.find({
            $or: [
                { senderId: currentUser.userId, receiverId },
                { senderId: receiverId, receiverId: currentUser.userId },
            ],
        }).sort({ createdAt: 1 });

        return NextResponse.json({ messages });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        await dbConnect();
        const { receiverId, message } = await req.json();
        const currentUser = await getUserFromToken();

        if (!currentUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        if (!receiverId || !message) return NextResponse.json({ error: 'Receiver ID and message are required' }, { status: 400 });

        const newMessage = await Message.create({
            senderId: currentUser.userId,
            receiverId,
            message,
        });

        return NextResponse.json({ message: newMessage }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
