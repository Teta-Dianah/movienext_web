"use client"
import { useState, useEffect } from "react"
import { MovieDetailInterface } from "@/types/movieDetailType"
import { accessToken, baseUrl } from "@/utils"
import { useParams } from "next/navigation"
import { useRouter } from "next/navigation"
import Image from "next/image"

interface CastMember {
    id: number
    name: string
    character: string
    profile_path: string
}

export default function MoviePage() {
    const [movie, setMovie] = useState<MovieDetailInterface | null>(null)
    const [cast, setCast] = useState<CastMember[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    const { id } = useParams()

    const fetchMovieDetails = async () => {
        try {
            if (!id) {
                router.push("/")
                return
            }

            // fetch movie details
            const res = await fetch(`${baseUrl}/movie/${id}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })
            const data = await res.json() as MovieDetailInterface
            setMovie(data)

            // fetch cast
            const creditsRes = await fetch(`${baseUrl}/movie/${id}/credits`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })
            const creditsData = await creditsRes.json()
            setCast(creditsData.cast.slice(0, 10))

        } catch (error) {
            console.error("failed to get movie:", error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchMovieDetails()
    }, [id])

    if (isLoading) {
        return (
            <div className="text-xl font-bold text-center text-white mt-20">
                Loading...
            </div>
        )
    }

    if (!movie) {
        return <p className="text-gray-400 text-xl text-center mt-20">Movie not found.</p>
    }

    const rating = Math.round(movie.vote_average * 10)
    const hours = Math.floor(movie.runtime / 60)
    const mins = movie.runtime % 60

    let ratingColor = "low"
    if (rating >= 70) {
        ratingColor = ""
    } else if (rating >= 50) {
        ratingColor = "medium"
    }

    return (
        <div>
            <div className="bg-slate-900">
                <div className="max-w-5xl mx-auto px-4 py-10">
                    <button
                        onClick={() => router.push("/")}
                        className="text-sky-400 text-sm mb-4 inline-block"
                    >
                        &larr; Go Back
                    </button>

                    <div className="flex flex-col md:flex-row gap-8">
                        {/* poster */}
                        <div>
                            {movie.poster_path ? (
                                <Image
                                    src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                                    alt={movie.title}
                                    width={300}
                                    height={450}
                                    className="rounded-lg"
                                />
                            ) : (
                                <div className="w-[300px] h-[450px] bg-gray-700 rounded-lg flex items-center justify-center text-gray-400">
                                    No Image
                                </div>
                            )}
                        </div>

                        {/* info */}
                        <div>
                            <h1 className="text-3xl font-bold">
                                {movie.title}
                                {movie.release_date && (
                                    <span className="font-normal text-gray-300">
                                        {" "}({movie.release_date.split("-")[0]})
                                    </span>
                                )}
                            </h1>

                            {/* genres and runtime */}
                            <div className="flex flex-wrap gap-2 mt-2 text-sm text-gray-300">
                                {movie.genres.map((g) => (
                                    <span key={g.id} className="border border-gray-500 rounded-full px-3 py-1">
                                        {g.name}
                                    </span>
                                ))}
                                {movie.runtime > 0 && <span>{hours}h {mins}m</span>}
                            </div>

                            {/* rating */}
                            <div className="flex items-center gap-3 mt-4">
                                <div className={`rating-circle ${ratingColor}`}>
                                    {rating}%
                                </div>
                                <span className="text-sm font-bold">User Score</span>
                            </div>

                            {movie.tagline && (
                                <p className="italic text-gray-400 mt-4">{movie.tagline}</p>
                            )}

                            <h3 className="font-bold mt-4 text-lg">Overview</h3>
                            <p className="text-gray-300 mt-1">
                                {movie.overview || "No overview available."}
                            </p>
                        </div>
                    </div>

                    {/* cast section */}
                    {cast.length > 0 && (
                        <div className="mt-10">
                            <h2 className="text-xl font-bold mb-4">Cast</h2>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                {cast.map((person) => (
                                    <div key={person.id} className="bg-gray-800 rounded-lg overflow-hidden">
                                        {person.profile_path ? (
                                            <Image
                                                src={`https://image.tmdb.org/t/p/w200/${person.profile_path}`}
                                                alt={person.name}
                                                width={200}
                                                height={300}
                                                className="w-full"
                                            />
                                        ) : (
                                            <div className="w-full h-[200px] bg-gray-700 flex items-center justify-center text-gray-400 text-sm">
                                                No Photo
                                            </div>
                                        )}
                                        <div className="p-2">
                                            <p className="font-bold text-sm">{person.name}</p>
                                            <p className="text-gray-400 text-xs">{person.character}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
