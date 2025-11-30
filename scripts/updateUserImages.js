const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.DATABASE_URL || process.env.MONGODB_URI;

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  image: { type: String },
  bio: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

const userImages = {
  'iamdillion': 'https://i.pravatar.cc/150?img=12',
  'getstream_io': 'https://i.pravatar.cc/150?img=25',
  'jake': 'https://i.pravatar.cc/150?img=33',
  'joe': 'https://i.pravatar.cc/150?img=15',
  'mike': 'https://i.pravatar.cc/150?img=18',
  'sarahdesigns': 'https://i.pravatar.cc/150?img=44',
  'alexkumar': 'https://i.pravatar.cc/150?img=60'
};

async function updateUserImages() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    for (const [username, image] of Object.entries(userImages)) {
      const result = await User.updateOne(
        { username },
        { $set: { image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`✅ Updated ${username} to ${image}`);
      }
    }

    console.log('\n✨ All user images updated!\n');
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error updating users:', error);
    await mongoose.connection.close();
  }
}

updateUserImages();
