import { NextResponse } from 'next/server';
import { getUserFromToken } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function GET() {
    const userFromToken = await getUserFromToken();
    if (!userFromToken) {
        return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findById(userFromToken.userId).select('name email role');
    if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
        user: {
            userId: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
}
