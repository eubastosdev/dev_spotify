
document.addEventListener("DOMContentLoaded", () => {
	const artistsData = [
		{ name: "Drake", image: "./assets/img/artist-drake.webp" },
		{ name: "Kanye West", image: "./assets/img/artist-kanyewest.webp" },
		{ name: "Lil Wayne", image: "./assets/img/artist-lilwayne.webp" },
		{ name: "PARTYNEXTDOOR", image: "./assets/img/artist-partynextdoor.webp" },
		{ name: "Post Malone", image: "./assets/img/artist-postmalone.webp" },
		{ name: "The Neighbourhood", image: "./assets/img/artist-theneighbourhood.webp" },
	];

	const albumsData = [
		{ name: "BK", image: "./assets/img/album-bk.webp" },
		{ name: "The E.N.D. - Black Eyed Peas", image: "./assets/img/album-black-eyed-peas.webp" },
		{ name: "Motion - Calvin Harris", image: "./assets/img/album-calvin-harris.webp" },
		{ name: "Chris Brown", image: "./assets/img/album-chris-brown.webp" },
		{ name: "Pumapjl", image: "./assets/img/album-pumapjl.webp" },
		{ name: "Sabrina Carpenter", image: "./assets/img/album-sabrina-carpenter.webp" },
		{ name: "Shawn Mendes", image: "./assets/img/album_shawn-mendes.webp" },
	];

	const artistsGrid = document.querySelector(".artists-grid");
	const albumsGrid = document.querySelector(".albums-grid");

	const renderCards = (items, grid, type, imageDescription) => {
		items.forEach(({ name, image }) => {
			const card = document.createElement("article");
			card.classList.add(`${type}-card`);

			const cover = document.createElement("img");
			cover.src = image;
			cover.alt = `${imageDescription}: ${name}`;

			const title = document.createElement("h3");
			title.textContent = name;

			card.append(cover, title);
			grid.appendChild(card);
		});
	};

	renderCards(artistsData, artistsGrid, "artist", "Artista");
	renderCards(albumsData, albumsGrid, "album", "Capa do álbum");
});



