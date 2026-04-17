"use client"
import { useState, useEffect } from "react"
import { Movie, MoviesResponse } from "@/types/moviesType"
import { accessToken, baseUrl } from "@/utils"
import MovieCard from "@/app/components/MovieCard"

export default function HomePage() {
    const [trending, setTrending] = useState<Movie[]>([])
    const [action, setAction] = useState<Movie[]>([])
    const [comedy, setComedy] = useState<Movie[]>([])
    const [horror, setHorror] = useState<Movie[]>([])
    const [romance, setRomance] = useState<Movie[]>([])
    const [scifi, setScifi] = useState<Movie[]>([])
    const [animation, setAnimation] = useState<Movie[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchMovies = async () => {
        setIsLoading(true)
        try {
            // trending
            const trendingRes = await fetch(`${baseUrl}/trending/movie/week`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const trendingData = await trendingRes.json() as MoviesResponse
            setTrending(trendingData.results.slice(0, 8))

            // action (genre id 28)
            const actionRes = await fetch(`${baseUrl}/discover/movie?with_genres=28&sort_by=popularity.desc`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const actionData = await actionRes.json() as MoviesResponse
            setAction(actionData.results.slice(0, 8))

            // comedy (genre id 35)
            const comedyRes = await fetch(`${baseUrl}/discover/movie?with_genres=35&sort_by=popularity.desc`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const comedyData = await comedyRes.json() as MoviesResponse
            setComedy(comedyData.results.slice(0, 8))

            // horror (genre id 27)
            const horrorRes = await fetch(`${baseUrl}/discover/movie?with_genres=27&sort_by=popularity.desc`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const horrorData = await horrorRes.json() as MoviesResponse
            setHorror(horrorData.results.slice(0, 8))

            // romance (genre id 10749)
            const romanceRes = await fetch(`${baseUrl}/discover/movie?with_genres=10749&sort_by=popularity.desc`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const romanceData = await romanceRes.json() as MoviesResponse
            setRomance(romanceData.results.slice(0, 8))

            // science fiction (genre id 878)
            const scifiRes = await fetch(`${baseUrl}/discover/movie?with_genres=878&sort_by=popularity.desc`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const scifiData = await scifiRes.json() as MoviesResponse
            setScifi(scifiData.results.slice(0, 8))

            // animation (genre id 16)
            const animationRes = await fetch(`${baseUrl}/discover/movie?with_genres=16&sort_by=popularity.desc`, {
                headers: { Authorization: `Bearer ${accessToken}` }
            })
            const animationData = await animationRes.json() as MoviesResponse
            setAnimation(animationData.results.slice(0, 8))

        } catch (error) {
            console.error("failed to fetch movies:", error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchMovies()
    }, [])

    return (
        <div>
            {/* hero section */}
            <div className="bg-slate-900 py-16 px-4">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-4xl font-bold mb-2">Welcome.</h1>
                    <p className="text-xl text-gray-300 mb-8">
                        Millions of movies to discover. Explore now.
                    </p>

                    <form action="/search" className="flex">
                        <input
                            type="text"
                            name="query"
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

            {/* movies */}
            <div className="max-w-5xl mx-auto px-4 py-8">
                {isLoading ? (
                    <div className="text-xl font-bold text-center text-white">
                        Loading...
                    </div>
                ) : (
                    <>
                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Trending This Week</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {trending.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Action</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {action.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Comedy</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {comedy.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Horror</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {horror.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Romance</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {romance.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Science Fiction</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {scifi.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>

                        <div className="mb-10">
                            <h2 className="text-xl font-bold mb-4">Animation</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                {animation.map((movie) => (
                                    <MovieCard key={movie.id} movie={movie} />
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
