import React, { useState, createContext } from "react";

export const WishListContext = createContext({
	wishlist: [],
	addToWishlist: () => {},
	removeFromWishlist: () => {},
});
