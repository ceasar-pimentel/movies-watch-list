import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import { IoIosSearch } from "react-icons/io";
import React from "react";
import MovieTile from "../components/MovieTile";
import type Movie from "../Interfaces/IMovie";

const key = import.meta.env.VITE_API_KEY;
const baseUrl = import.meta.env.VITE_DATABASE_URL;

export default function Home() {
	const [queryParam, setQueryParam] = React.useState("");
	const [movieData, setMovieData] = React.useState<Movie[]>([]);
	const [error, setError] = React.useState<string>("");

	const handleSearchClick = async (event: React.FormEvent) => {
		event.preventDefault();
		setMovieData([]);
		setError("");

		const res = await fetch(`${baseUrl}/?apikey=${key}&s=${queryParam}`);
		const data = await res.json();

		if (data.Response === "False") {
			setError(data.Error || "No results found");
			return;
		}

		setMovieData(data.Search ?? []);
		console.log(data);
	};

	const movieElements = movieData?.map((item, index) => {
		return (
			<div key={item.imdbID}>
				<MovieTile movieData={item} />
				{index !== movieData.length - 1 && (
					<span className={styles.divider}></span>
				)}
			</div>
		);
	});

	const onSearchInputChange = async (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		setQueryParam(event.target.value);
	};

	return (
		<>
			<div className={styles.stickyContainer}>
				<header className={styles.header}>
					<h1 className={styles.title}>Find your film</h1>
					<Link className={styles.watchlistLink} to="/watchlist">
						My watchlist
					</Link>
					<form className={styles.searchBar} onSubmit={handleSearchClick}>
						<span>
							<IoIosSearch className={styles.searchIcon} />
						</span>
						<input
							className={styles.searchInput}
							type="search"
							placeholder="search for movie"
							value={queryParam}
							onChange={onSearchInputChange}
						/>
						<button className={styles.searchBtn} type="submit">
							Search
						</button>
					</form>
				</header>
			</div>
			<main className={styles.mainSection}>
				{error ? <p className={styles.error}>{error}</p> : movieElements}
			</main>
		</>
	);
}
