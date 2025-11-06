const init = () => {
	const inputForm = document.querySelector('form');

	if (!inputForm) return;

	inputForm.addEventListener('submit', (event) => {
		event.preventDefault();
		const input = document.querySelector('input#searchByID');

		if (!input) return;

		fetch(`http://localhost:3000/movies/${input.value}`)
			.then(response => {
				if (!response.ok) {
					throw new Error(`Movie not found (${response.status})`);
				}
				return response.json();
			})
			.then(data => {
				const title = document.querySelector('section#movieDetails h4');
				const summary = document.querySelector('section#movieDetails p');

				if (title) title.innerText = data.title;
				if (summary) summary.innerText = data.summary;
			})
			.catch(error => {
				const title = document.querySelector('section#movieDetails h4');
				const summary = document.querySelector('section#movieDetails p');
				if (title) title.innerText = 'Not found';
				if (summary) summary.innerText = error.message;
				console.error(error);
			});
	});
}

document.addEventListener('DOMContentLoaded', init);