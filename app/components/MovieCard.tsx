"use client"
import { Movie } from "@/types/moviesType"
import Image from "next/image"
import { useRouter } from "next/navigation"

interface CardProps {
    movie: Movie
}

export default function MovieCard({ movie }: CardProps) {
    const router = useRouter()
    const imageUrl = `https://image.tmdb.org/t/p/w500/${movie.poster_path}`

    const ratingPercent = Math.round(movie.vote_average * 10)

    let ratingColor = "low"
    if (ratingPercent >= 70) {
        ratingColor = ""
    } else if (ratingPercent >= 50) {
        ratingColor = "medium"
    }

    return (
        <div
            className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer"
            onClick={() => router.push(`/movie/${movie.id}`)}
        >
            {movie.poster_path ? (
                <Image
                    src={imageUrl}
                    alt={movie.title}
                    width={500}
                    height={750}
                    className="w-full"
                />
            ) : (
                <div className="w-full h-[300px] bg-gray-700 flex items-center justify-center text-gray-400">
                    No Image
                </div>
            )}

            <div className="p-3 relative">
                <div className={`rating-circle ${ratingColor} absolute -top-5 left-3`}>
                    {ratingPercent}%
                </div>
                <h3 className="mt-4 font-bold text-sm">{movie.title}</h3>
                <p className="text-gray-400 text-xs mt-1">{movie.release_date}</p>
            </div>
        </div>
    )
}
