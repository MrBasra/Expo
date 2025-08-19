import Image from "next/image";
import Link from "next/link";
import type { Listing } from "../services/api";

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 w-full">
        <Image
          src={listing.imageUrl || "/placeholder-image.jpg"}
          alt={listing.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
            {listing.category}
          </span>
        </div>
        <div className="absolute bottom-2 left-2">
          <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
            {listing.status}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{listing.title}</h3>
          <span className="text-xl font-bold text-blue-600 ml-2">{formatPrice(listing.price)}</span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{listing.description}</p>

        <div className="flex items-center text-gray-500 text-sm mb-3">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="truncate">
            {listing.address}, {listing.city}, {listing.state} {listing.zipCode}
          </span>
        </div>

        <div className="flex justify-between items-center text-xs text-gray-400 mb-3">
          <span>Listed: {formatDate(listing.createdAt)}</span>
          <span>Updated: {formatDate(listing.updatedAt)}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span>
              Coordinates: {listing.coordinates.latitude.toFixed(4)},{" "}
              {listing.coordinates.longitude.toFixed(4)}
            </span>
          </div>

          <Link
            href={`/listings/${listing.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
