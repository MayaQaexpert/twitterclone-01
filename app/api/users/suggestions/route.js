import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import connectDB from '../../../../lib/mongodb';
import User from '../../../../models/User';

// GET suggested users to follow
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);
    
    await connectDB();

    // Get random users (exclude current user if logged in)
    const query = session ? { email: { $ne: session.user.email } } : {};
    
    const users = await User.find(query)
      .select('name username image bio')
      .limit(5);

    const suggestions = users.map(user => ({
      id: user._id.toString(),
      name: user.name,
      username: user.username,
      image: user.image || '/maya.jpg',
      bio: user.bio || '',
    }));

    return NextResponse.json({ users: suggestions }, { status: 200 });
  } catch (error) {
    console.error('Error fetching user suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch suggestions' },
      { status: 500 }
    );
  }
}
