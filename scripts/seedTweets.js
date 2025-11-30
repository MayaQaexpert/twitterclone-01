const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

// MongoDB connection string from environment variable
const MONGODB_URI = process.env.DATABASE_URL || process.env.MONGODB_URI;

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  image: { type: String },
  bio: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// Tweet Schema
const tweetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  body: { type: String, required: true },
  media: [{ type: String }],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  retweets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  replies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tweet' }],
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isReply: { type: Boolean, default: false },
  replyTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Tweet' },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Tweet = mongoose.models.Tweet || mongoose.model('Tweet', tweetSchema);

const users = [
  {
    name: 'Dillion',
    username: 'iamdillion',
    email: 'dillion@example.com',
    image: 'https://i.pravatar.cc/150?img=12',
    bio: 'Just here, doing my thing. Developer advocate at @getstream_io',
    tweets: [
      { body: "Just published a new article about React Server Components! 🚀 Check it out on my blog #React #WebDev", media: [] },
      { body: "Working on some exciting features for @getstream_io today. Can't wait to share what we're building! 💻", media: [] },
      { body: "Coffee ☕ + Code 💻 = Perfect Sunday morning", media: [] },
    ]
  },
  {
    name: 'Stream',
    username: 'getstream_io',
    email: 'stream@example.com',
    image: 'https://i.pravatar.cc/150?img=25',
    bio: 'Deploy activity feeds and chat at scale with Stream – an API driven platform powering over a billion end users.',
    tweets: [
      { body: "🎉 Exciting news! We just launched our new Chat SDK with enhanced moderation features. Try it out today! #StreamChat #SDK", media: [] },
      { body: "Building scalable real-time applications has never been easier. Our API handles billions of updates daily 🚀 #RealTime #API", media: [] },
    ]
  },
  {
    name: 'Jake',
    username: 'jake',
    email: 'jake@example.com',
    image: 'https://i.pravatar.cc/150?img=33',
    bio: 'Just Jake, nothing much',
    tweets: [
      { body: "Beautiful day for a walk in the park 🌳☀️", media: ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"] },
      { body: "Anyone else obsessed with mechanical keyboards? Just got my new custom build! ⌨️ #MechanicalKeyboard", media: [] },
      { body: "Finished binge-watching that new series everyone's talking about. Mind = blown 🤯", media: [] },
    ]
  },
  {
    name: 'Joe',
    username: 'joe',
    email: 'joe@example.com',
    image: 'https://i.pravatar.cc/150?img=15',
    bio: 'How are you?',
    tweets: [
      { body: "Good morning everyone! Hope you all have an amazing day ahead ☀️ #GoodVibes", media: [] },
      { body: "Just tried that new restaurant downtown. The food was incredible! 🍕🍝 Highly recommend!", media: [] },
      { body: "Working from home has its perks. My cat is my new coworker 😺 #WFH #CatsOfTwitter", media: [] },
    ]
  },
  {
    name: 'Mike',
    username: 'mike',
    email: 'mike@example.com',
    image: 'https://i.pravatar.cc/150?img=18',
    bio: 'I am mike here. I do things on #react and #javascript',
    tweets: [
      { body: "Just discovered this awesome React hook that simplifies state management. Game changer! 🔥 #ReactJS #JavaScript", media: [] },
      { body: "Debugging is 90% of programming. The other 10% is writing bugs 😅 #DevHumor #Programming", media: [] },
      { body: "New blog post: '10 JavaScript Array Methods You Should Know' - Check it out! 📝 #JavaScript #WebDev", media: [] },
      { body: "TypeScript is making my life so much easier. Types for the win! 💙 #TypeScript #Developer", media: [] },
    ]
  },
  {
    name: 'Sarah Chen',
    username: 'sarahdesigns',
    email: 'sarah@example.com',
    image: 'https://i.pravatar.cc/150?img=44',
    bio: 'UI/UX Designer | Creating beautiful digital experiences ✨',
    tweets: [
      { body: "Just finished redesigning our company's mobile app! The new user flow is so much cleaner 📱✨ #UIUXDesign #MobileApp", media: [] },
      { body: "Color psychology in design is fascinating. Small changes can make huge impacts on user behavior 🎨 #DesignThinking", media: [] },
      { body: "Beautiful cherry blossoms today! Spring is my favorite season 🌸", media: ["https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"] },
    ]
  },
  {
    name: 'Alex Kumar',
    username: 'alexkumar',
    email: 'alex@example.com',
    image: 'https://i.pravatar.cc/150?img=60',
    bio: 'Software Engineer @ Tech Corp | AI Enthusiast 🤖',
    tweets: [
      { body: "The possibilities with GPT-4 are endless! Just built a chatbot that actually understands context 🤖 #AI #MachineLearning", media: [] },
      { body: "Attended an amazing AI conference today. The future is now! 🚀 #ArtificialIntelligence #Innovation", media: [] },
      { body: "Sunset from the office rooftop. Sometimes you need to take a break and appreciate the view 🌅", media: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"] },
    ]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing tweets...');
    await Tweet.deleteMany({});
    
    console.log('👥 Creating users and tweets...\n');

    for (const userData of users) {
      // Check if user already exists
      let user = await User.findOne({ email: userData.email });
      
      if (!user) {
        // Create new user
        const hashedPassword = await bcrypt.hash('password123', 10);
        user = await User.create({
          name: userData.name,
          username: userData.username,
          email: userData.email,
          password: hashedPassword,
          image: userData.image,
          bio: userData.bio,
        });
        console.log(`✅ Created user: ${user.name} (@${user.username})`);
      } else {
        console.log(`ℹ️  User exists: ${user.name} (@${user.username})`);
      }

      // Create tweets for this user
      for (const tweetData of userData.tweets) {
        const tweet = await Tweet.create({
          userId: user._id,
          body: tweetData.body,
          media: tweetData.media,
          likes: [],
          retweets: [],
          replies: [],
          bookmarks: [],
          isReply: false,
          replyTo: null,
        });
        console.log(`   📝 Created tweet: "${tweet.body.substring(0, 50)}..."`);
      }
      console.log('');
    }

    const totalUsers = await User.countDocuments();
    const totalTweets = await Tweet.countDocuments();
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✨ Database seeded successfully!');
    console.log(`👥 Total users: ${totalUsers}`);
    console.log(`📝 Total tweets: ${totalTweets}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('💡 You can now sign in with any of these accounts:');
    console.log('   Email: dillion@example.com');
    console.log('   Email: stream@example.com');
    console.log('   Email: jake@example.com');
    console.log('   Password: password123 (for all accounts)\n');
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    await mongoose.connection.close();
  }
}

seedDatabase();
