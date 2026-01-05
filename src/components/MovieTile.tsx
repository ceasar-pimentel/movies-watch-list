import type Movie from "../Interfaces/IMovie";
import type MovieDetails from "../Interfaces/IMovieDetails";
import styles from "./MovieTile.module.css";
import React from "react";
import { IoIosStar } from "react-icons/io";
import { FaPlusCircle } from "react-icons/fa";

interface movieTileProps {
	movieData: Movie;
}

const key = import.meta.env.VITE_API_KEY;
const baseUrl = import.meta.env.VITE_DATABASE_URL;

console.log(key);

export default function MovieTile({
	movieData,
}: movieTileProps): React.JSX.Element | null {
	const [movie, setMovie] = React.useState<MovieDetails | null>(null);
	const [imgSrc, setImgSrc] = React.useState<string | undefined>(
		movieData?.Poster
	);

	const errorImg = "https://img.icons8.com/parakeet-line/96/image.png";

	React.useEffect(() => {
		fetch(`${baseUrl}/?apikey=${key}&i=${movieData.imdbID}`)
			.then((res) => res.json())
			.then((data) => setMovie(data));
	}, [movieData.imdbID]);

	return movie ? (
		<article key={movie.imdbID} className={styles.movieSection}>
			<img
				className={styles.movieImg}
				src={imgSrc}
				onError={(event: React.SyntheticEvent<HTMLImageElement, Event>) => {
					event.currentTarget.onerror = null;
					setImgSrc(errorImg);
				}}
			/>
			<div className={styles.movieDetails}>
				<div className={styles.primaryDetailsDiv}>
					<h3>{movie.Title}</h3>
					<div
						className={styles.rating}
						role="img"
						aria-label={`Rating: ${movie.Ratings[0].Value}`}
					>
						<IoIosStar className={styles.starIcon} />
						<span>{movie.Ratings[0].Value}</span>
					</div>
				</div>
				<ul className={styles.secondaryDetailsDiv}>
					<li>{movie.Runtime}</li>
					<li>{movie.Genre}</li>
					<li>
						<button type="button" className={styles.wishlistButton}>
							<FaPlusCircle />
							<span>wishlist</span>
						</button>
					</li>
				</ul>
				<p>{movie.Plot}</p>
			</div>
		</article>
	) : null;
}
