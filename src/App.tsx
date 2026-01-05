import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import WatchList from "./pages/WatchList";
function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/watchlist" element={<WatchList />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
