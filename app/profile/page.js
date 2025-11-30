'use client'

import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import TweetCard from '../components/TweetCard'
import { HiArrowLeft, HiOutlineCalendar, HiOutlineLocationMarker } from 'react-icons/hi'
import { MdVerified } from 'react-icons/md'

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('tweets')
  const [tweets, setTweets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/')
    }
  }, [status, router])

  useEffect(() => {
    fetchUserTweets()
  }, [session])

  const fetchUserTweets = async () => {
    try {
      const response = await fetch('/api/tweets')
      const data = await response.json()
      if (session) {
        const userTweets = data.tweets.filter(tweet => tweet.userId === session.user.id)
        setTweets(userTweets)
      }
    } catch (error) {
      console.error('Error fetching tweets:', error)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1d9bf0]"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const userLikedTweets = tweets.filter(tweet => 
    tweet.likes?.includes(session.user.id)
  )

  return (
    <div className="min-h-screen border-x border-gray-200 max-h-screen overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="flex items-center space-x-4 px-4 py-2">
          <button 
            onClick={() => router.push('/')}
            className="hover:bg-gray-100 rounded-full p-2 transition-colors"
          >
            <HiArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h2 className="font-bold text-lg">{session.user.name}</h2>
            <p className="text-gray-500 text-xs">{tweets.length} Tweets</p>
          </div>
        </div>
        
        {/* For you / Following tabs */}
        <div className="flex border-t border-gray-100">
          <button className="flex-1 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors relative text-gray-900">
            For you
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1d9bf0] rounded-full"></div>
          </button>
          <button className="flex-1 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors text-gray-500">
            Following
          </button>
        </div>
      </div>

      {/* Cover Photo */}
      <div className="h-10 bg-gradient-to-r from-blue-400 to-purple-500"></div>

      {/* Profile Info */}
      <div className="px-4 pb-3">
        <div className="flex justify-between items-start -mt-5 mb-3">
          <div className="relative">
            <Image
              src={session.user.image || '/maya.jpg'}
              alt={session.user.name}
              width={40}
              height={40}
              className="rounded-full border-2 border-white"
            />
          </div>
          <button className="mt-5 border border-gray-300 hover:bg-gray-100 font-semibold text-xs px-3 py-1 rounded-full transition-colors">
            Edit profile
          </button>
        </div>

        <div className="mb-2">
          <div className="flex items-center space-x-1">
            <h2 className="font-bold text-lg">{session.user.name}</h2>
            <MdVerified className="text-[#1d9bf0] h-4 w-4" />
          </div>
          <p className="text-gray-500 text-sm">@{session.user.username}</p>
        </div>

        <p className="text-gray-900 text-sm mb-2">
          Digital creator | Tech enthusiast | Building amazing things 🚀
        </p>

        <div className="flex items-center space-x-3 text-gray-500 text-xs mb-2">
          <div className="flex items-center space-x-1">
            <HiOutlineLocationMarker className="h-3.5 w-3.5" />
            <span>Earth</span>
          </div>
          <div className="flex items-center space-x-1">
            <HiOutlineCalendar className="h-3.5 w-3.5" />
            <span>Joined November 2025</span>
          </div>
        </div>

        <div className="flex space-x-4 text-xs">
          <div>
            <span className="font-bold text-gray-900">420</span>
            <span className="text-gray-500 ml-1">Following</span>
          </div>
          <div>
            <span className="font-bold text-gray-900">1.2K</span>
            <span className="text-gray-500 ml-1">Followers</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 sticky top-[113px] bg-white z-10">
        <div className="flex">
          <button
            onClick={() => setActiveTab('tweets')}
            className={`flex-1 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors relative ${
              activeTab === 'tweets' ? 'text-gray-900' : 'text-gray-500'
            }`}
          >
            Tweets
            {activeTab === 'tweets' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1d9bf0] rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('replies')}
            className={`flex-1 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors relative ${
              activeTab === 'replies' ? 'text-gray-900' : 'text-gray-500'
            }`}
          >
            Replies
            {activeTab === 'replies' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1d9bf0] rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('media')}
            className={`flex-1 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors relative ${
              activeTab === 'media' ? 'text-gray-900' : 'text-gray-500'
            }`}
          >
            Media
            {activeTab === 'media' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1d9bf0] rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('likes')}
            className={`flex-1 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors relative ${
              activeTab === 'likes' ? 'text-gray-900' : 'text-gray-500'
            }`}
          >
            Likes
            {activeTab === 'likes' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1d9bf0] rounded-full"></div>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="pb-4">
        {activeTab === 'tweets' && (
          tweets.length > 0 ? (
            tweets.slice(0, 3).map(tweet => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <p className="text-sm">No tweets yet</p>
            </div>
          )
        )}
        {activeTab === 'likes' && (
          userLikedTweets.length > 0 ? (
            userLikedTweets.slice(0, 3).map(tweet => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <p className="text-sm">No liked tweets yet</p>
            </div>
          )
        )}
        {activeTab === 'media' && (
          tweets.filter(t => t.images?.length > 0).length > 0 ? (
            tweets.filter(t => t.images?.length > 0).slice(0, 3).map(tweet => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <p className="text-sm">No media tweets yet</p>
            </div>
          )
        )}
        {activeTab === 'replies' && (
          <div className="p-8 text-center text-gray-500">
            <p className="text-sm">No replies yet</p>
          </div>
        )}
      </div>
    </div>
  )
}