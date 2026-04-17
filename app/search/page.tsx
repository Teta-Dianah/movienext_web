"use client"
import { useState, useEffect } from "react"
import { Movie, MoviesResponse } from "@/types/moviesType"
import { accessToken, baseUrl } from "@/utils"
import MovieCard from "@/app/components/MovieCard"
import { useRouter } from "next/navigation"

export default function SearchPage() {
    const [movies, setMovies] = useState<Movie[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const router = useRouter()

    const fetchSearchResults = async (query: string) => {
        setIsLoading(true)
        try {
            const res = await fetch(
                `${baseUrl}/search/movie?query=${query}&page=1`,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )
            const data = await res.json() as MoviesResponse
            setMovies(data.results || [])
        } catch (error) {
            console.error("search failed:", error)
        } finally {
            setIsLoading(false)
        }
    }

    // when the page loads, get the query from the url and search for it
    // window.location.search gives us "?query=batman"
    // we split by "=" to get just "batman"
    useEffect(() => {
        const search = window.location.search
        const query = decodeURIComponent(search.split("=")[1] || "")
        setSearchQuery(query)

        if (!query) {
            setIsLoading(false)
            return
        }

        fetchSearchResults(query)
    }, [])

    return (
        <div>
            <div className="bg-slate-900 py-6 px-4">
                <div className="max-w-5xl mx-auto">
                    <button onClick={() => router.push("/")} className="text-sky-400 mb-4 inline-block">
                        &larr; Go Back
                    </button>
                    <form action="/search" className="flex mt-2">
                        <input
                            type="text"
                            name="query"
                            defaultValue={searchQuery}
                            placeholder="Search for a movie..."
                            className="w-full px-5 py-3 rounded-l-full text-black bg-white text-lg"
                        />
                        <button
                            type="submit"
                            className="bg-sky-500 text-white font-bold px-8 py-3 rounded-r-full"
                        >
                            Search
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8">
                {searchQuery ? (
                    <h2 className="text-xl font-bold mb-6">Results for &quot;{searchQuery}&quot;</h2>
                ) : (
                    <h2 className="text-xl font-bold mb-6">Search for a movie</h2>
                )}

                {isLoading ? (
                    <div className="text-xl font-bold text-center text-white">
                        Loading...
                    </div>
                ) : movies.length === 0 ? (
                    <p className="text-gray-400">No movies found.</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {movies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
