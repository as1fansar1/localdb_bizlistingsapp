import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

const API_URL = 'http://localhost:8000/api/listings/'

function ListingDetail() {
  const { id } = useParams()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchListing()
  }, [id])

  const fetchListing = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/${id}`)
      if (!response.ok) {
        throw new Error('Failed to fetch listing')
      }
      const data = await response.json()
      setListing(data)
      setError(null)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching listing:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="text-airbnb-gray">Loading listing...</div>
        </div>
      </div>
    )
  }

  if (error || !listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="text-red-600 mb-4">Error: {error || 'Listing not found'}</div>
          <Link 
            to="/" 
            className="text-airbnb-red hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link 
        to="/" 
        className="inline-flex items-center text-airbnb-dark hover:text-airbnb-red mb-6 transition-colors"
      >
        <span className="mr-2">←</span>
        Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="overflow-hidden rounded-2xl">
          <img
            src={listing.image_url || 'https://via.placeholder.com/1200x800'}
            alt={listing.name}
            className="w-full h-[500px] object-cover"
          />
        </div>

        {/* Details Section */}
        <div>
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-airbnb-dark mb-2">
              {listing.name}
            </h1>
            <p className="text-airbnb-gray">{listing.address}</p>
          </div>

          <div className="border-t border-b border-gray-200 py-6 my-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-3xl font-semibold text-airbnb-dark">
                  ${listing.price}
                </div>
                <div className="text-airbnb-gray">per day</div>
              </div>
              <span className="inline-block px-4 py-2 text-sm font-medium text-airbnb-teal bg-teal-50 rounded-full">
                {listing.category}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-airbnb-dark mb-3">
              About
            </h2>
            <p className="text-airbnb-gray leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-xl font-semibold text-airbnb-dark mb-4">
              Contact Information
            </h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-airbnb-gray w-20 flex-shrink-0">Phone:</span>
                <span className="text-airbnb-dark">{listing.phone}</span>
              </div>
              <div className="flex items-start">
                <span className="text-airbnb-gray w-20 flex-shrink-0">Email:</span>
                <a 
                  href={`mailto:${listing.email}`}
                  className="text-airbnb-red hover:underline"
                >
                  {listing.email}
                </a>
              </div>
              <div className="flex items-start">
                <span className="text-airbnb-gray w-20 flex-shrink-0">Address:</span>
                <span className="text-airbnb-dark">{listing.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ListingDetail

