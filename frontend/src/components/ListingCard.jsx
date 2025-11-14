import { Link } from 'react-router-dom'

function ListingCard({ listing }) {
  return (
    <Link 
      to={`/listing/${listing.id}`}
      className="block cursor-pointer group"
    >
      <div className="overflow-hidden rounded-xl">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
          <img
            src={listing.image_url || 'https://via.placeholder.com/800x600'}
            alt={listing.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="pt-3">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-airbnb-dark line-clamp-1">
              {listing.name}
            </h3>
            <div className="flex items-center ml-2">
              <span className="text-sm font-semibold text-airbnb-dark">
                ${listing.price}
              </span>
              <span className="text-sm text-airbnb-gray ml-1">/day</span>
            </div>
          </div>
          <p className="text-sm text-airbnb-gray mt-1 line-clamp-2">
            {listing.address}
          </p>
          <div className="mt-2">
            <span className="inline-block px-2 py-1 text-xs font-medium text-airbnb-teal bg-teal-50 rounded-full">
              {listing.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ListingCard

