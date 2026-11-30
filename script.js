// Państwa i ich kody ISO 3166-1 alpha-2 używane przez flagcdn.com.
const countries = [
	// Europa
	["Albania", "al", "europe"],
	["Andora", "ad", "europe"],
	["Austria", "at", "europe"],
	["Białoruś", "by", "europe"],
	["Belgia", "be", "europe"],
	["Bośnia i Hercegowina", "ba", "europe"],
	["Bułgaria", "bg", "europe"],
	["Chorwacja", "hr", "europe"],
	["Cypr", "cy", "europe"],
	["Czarnogóra", "me", "europe"],
	["Czechy", "cz", "europe"],
	["Dania", "dk", "europe"],
	["Estonia", "ee", "europe"],
	["Finlandia", "fi", "europe"],
	["Francja", "fr", "europe"],
	["Grecja", "gr", "europe"],
	["Hiszpania", "es", "europe"],
	["Holandia", "nl", "europe"],
	["Irlandia", "ie", "europe"],
	["Islandia", "is", "europe"],
	["Kosowo", "xk", "europe"],
	["Liechtenstein", "li", "europe"],
	["Litwa", "lt", "europe"],
	["Luksemburg", "lu", "europe"],
	["Łotwa", "lv", "europe"],
	["Macedonia Północna", "mk", "europe"],
	["Malta", "mt", "europe"],
	["Mołdawia", "md", "europe"],
	["Monako", "mc", "europe"],
	["Niemcy", "de", "europe"],
	["Norwegia", "no", "europe"],
	["Polska", "pl", "europe"],
	["Portugalia", "pt", "europe"],
	["Rosja", "ru", "europe"],
	["Rumunia", "ro", "europe"],
	["San Marino", "sm", "europe"],
	["Serbia", "rs", "europe"],
	["Słowacja", "sk", "europe"],
	["Słowenia", "si", "europe"],
	["Szwajcaria", "ch", "europe"],
	["Szwecja", "se", "europe"],
	["Ukraina", "ua", "europe"],
	["Watykan", "va", "europe"],
	["Węgry", "hu", "europe"],
	["Wielka Brytania", "gb", "europe"],
	["Włochy", "it", "europe"],
	// Azja
	["Afganistan", "af", "asia"],
	["Arabia Saudyjska", "sa", "asia"],
	["Armenia", "am", "asia"],
	["Azerbejdżan", "az", "asia"],
	["Bahrajn", "bh", "asia"],
	["Bangladesz", "bd", "asia"],
	["Bhutan", "bt", "asia"],
	["Brunei", "bn", "asia"],
	["Chiny", "cn", "asia"],
	["Filipiny", "ph", "asia"],
	["Gruzja", "ge", "asia"],
	["Indie", "in", "asia"],
	["Indonezja", "id", "asia"],
	["Irak", "iq", "asia"],
	["Iran", "ir", "asia"],
	["Izrael", "il", "asia"],
	["Japonia", "jp", "asia"],
	["Jemen", "ye", "asia"],
	["Jordania", "jo", "asia"],
	["Kambodża", "kh", "asia"],
	["Katar", "qa", "asia"],
	["Kazachstan", "kz", "asia"],
	["Kirgistan", "kg", "asia"],
	["Korea Południowa", "kr", "asia"],
	["Korea Północna", "kp", "asia"],
	["Kuwejt", "kw", "asia"],
	["Laos", "la", "asia"],
	["Liban", "lb", "asia"],
	["Malezja", "my", "asia"],
	["Malediwy", "mv", "asia"],
	["Mjanma", "mm", "asia"],
	["Mongolia", "mn", "asia"],
	["Nepal", "np", "asia"],
	["Oman", "om", "asia"],
	["Pakistan", "pk", "asia"],
	["Singapur", "sg", "asia"],
	["Sri Lanka", "lk", "asia"],
	["Syria", "sy", "asia"],
	["Tadżykistan", "tj", "asia"],
	["Tajlandia", "th", "asia"],
	["Timor Wschodni", "tl", "asia"],
	["Turcja", "tr", "asia"],
	["Turkmenistan", "tm", "asia"],
	["Uzbekistan", "uz", "asia"],
	["Wietnam", "vn", "asia"],
	["Zjednoczone Emiraty Arabskie", "ae", "asia"],
	// Afryka
	["Algieria", "dz", "africa"],
	["Angola", "ao", "africa"],
	["Benin", "bj", "africa"],
	["Botswana", "bw", "africa"],
	["Burkina Faso", "bf", "africa"],
	["Burundi", "bi", "africa"],
	["Czad", "td", "africa"],
	["Demokratyczna Republika Konga", "cd", "africa"],
	["Dżibuti", "dj", "africa"],
	["Egipt", "eg", "africa"],
	["Erytrea", "er", "africa"],
	["Eswatini", "sz", "africa"],
	["Etiopia", "et", "africa"],
	["Gabon", "ga", "africa"],
	["Gambia", "gm", "africa"],
	["Ghana", "gh", "africa"],
	["Gwinea", "gn", "africa"],
	["Gwinea Bissau", "gw", "africa"],
	["Gwinea Równikowa", "gq", "africa"],
	["Kamerun", "cm", "africa"],
	["Kenia", "ke", "africa"],
	["Komory", "km", "africa"],
	["Kongo", "cg", "africa"],
	["Lesotho", "ls", "africa"],
	["Liberia", "lr", "africa"],
	["Libia", "ly", "africa"],
	["Madagaskar", "mg", "africa"],
	["Malawi", "mw", "africa"],
	["Mali", "ml", "africa"],
	["Maroko", "ma", "africa"],
	["Mauretania", "mr", "africa"],
	["Mauritius", "mu", "africa"],
	["Mozambik", "mz", "africa"],
	["Namibia", "na", "africa"],
	["Niger", "ne", "africa"],
	["Nigeria", "ng", "africa"],
	["Republika Południowej Afryki", "za", "africa"],
	["Republika Środkowoafrykańska", "cf", "africa"],
	["Rwanda", "rw", "africa"],
	["Senegal", "sn", "africa"],
	["Seszele", "sc", "africa"],
	["Sierra Leone", "sl", "africa"],
	["Somalia", "so", "africa"],
	["Sudan", "sd", "africa"],
	["Sudan Południowy", "ss", "africa"],
	["Tanzania", "tz", "africa"],
	["Togo", "tg", "africa"],
	["Tunezja", "tn", "africa"],
	["Uganda", "ug", "africa"],
	["Wybrzeże Kości Słoniowej", "ci", "africa"],
	["Wyspy Świętego Tomasza i Książęca", "st", "africa"],
	["Zambia", "zm", "africa"],
	["Zimbabwe", "zw", "africa"],
	["Republika Zielonego Przylądka", "cv", "africa"],
	// Ameryka Północna, Środkowa i Karaiby
	["Antigua i Barbuda", "ag", "northAmerica"],
	["Bahamy", "bs", "northAmerica"],
	["Barbados", "bb", "northAmerica"],
	["Belize", "bz", "northAmerica"],
	["Dominika", "dm", "northAmerica"],
	["Dominikana", "do", "northAmerica"],
	["Grenada", "gd", "northAmerica"],
	["Gwatemala", "gt", "northAmerica"],
	["Haiti", "ht", "northAmerica"],
	["Honduras", "hn", "northAmerica"],
	["Jamajka", "jm", "northAmerica"],
	["Kanada", "ca", "northAmerica"],
	["Kostaryka", "cr", "northAmerica"],
	["Kuba", "cu", "northAmerica"],
	["Meksyk", "mx", "northAmerica"],
	["Nikaragua", "ni", "northAmerica"],
	["Panama", "pa", "northAmerica"],
	["Saint Kitts i Nevis", "kn", "northAmerica"],
	["Saint Lucia", "lc", "northAmerica"],
	["Saint Vincent i Grenadyny", "vc", "northAmerica"],
	["Salwador", "sv", "northAmerica"],
	["Stany Zjednoczone", "us", "northAmerica"],
	["Trynidad i Tobago", "tt", "northAmerica"],
	// Ameryka Południowa
	["Argentyna", "ar", "southAmerica"],
	["Boliwia", "bo", "southAmerica"],
	["Brazylia", "br", "southAmerica"],
	["Chile", "cl", "southAmerica"],
	["Ekwador", "ec", "southAmerica"],
	["Gujana", "gy", "southAmerica"],
	["Kolumbia", "co", "southAmerica"],
	["Paragwaj", "py", "southAmerica"],
	["Peru", "pe", "southAmerica"],
	["Surinam", "sr", "southAmerica"],
	["Urugwaj", "uy", "southAmerica"],
	["Wenezuela", "ve", "southAmerica"],
	// Oceania
	["Australia", "au", "oceania"],
	["Fidżi", "fj", "oceania"],
	["Kiribati", "ki", "oceania"],
	["Mikronezja", "fm", "oceania"],
	["Nauru", "nr", "oceania"],
	["Nowa Zelandia", "nz", "oceania"],
	["Palau", "pw", "oceania"],
	["Papua-Nowa Gwinea", "pg", "oceania"],
	["Samoa", "ws", "oceania"],
	["Tonga", "to", "oceania"],
	["Tuvalu", "tv", "oceania"],
	["Vanuatu", "vu", "oceania"],
	["Wyspy Marshalla", "mh", "oceania"],
	["Wyspy Salomona", "sb", "oceania"],
];

const regionNames = {
	europe: "Europa",
	asia: "Azja",
	africa: "Afryka",
	northAmerica: "Ameryka Północna",
	southAmerica: "Ameryka Południowa",
	oceania: "Oceania",
	world: "Cały świat",
};

const aliases = new Map([
	["usa", "Stany Zjednoczone"],
	["stany zjednoczone ameryki", "Stany Zjednoczone"],
	["uk", "Wielka Brytania"],
	["anglia", "Wielka Brytania"],
	["niderlandy", "Holandia"],
	["korea", "Korea Południowa"],
	["korea poludniowa", "Korea Południowa"],
	["korea polnocna", "Korea Północna"],
	["republika korei", "Korea Południowa"],
	["macedonia", "Macedonia Północna"],
	["rpa", "Republika Południowej Afryki"],
	["republika poludniowej afryki", "Republika Południowej Afryki"],
	["wybrzeze kosci sloniowej", "Wybrzeże Kości Słoniowej"],
	["zielony przyladek", "Republika Zielonego Przylądka"],
]);

const normalize = value =>
	value
		.trim()
		.toLocaleLowerCase("pl")
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[’']/g, "")
		.replace(/[-–]/g, " ")
		.replace(/\s+/g, " ");

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const answerForm = document.getElementById("answerForm");
const answerInput = document.getElementById("answerInput");
const flagImage = document.getElementById("flagImage");
const feedback = document.getElementById("feedback");

let deck = [];
let currentIndex = 0;
let correctCount = 0;
let activeRegion = "world";
let locked = false;

function shuffle(items) {
	const result = [...items];

	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}

	return result;
}

function updateCounts() {
	Object.keys(regionNames)
		.filter(key => key !== "world")
		.forEach(region => {
			const count = countries.filter(country => country[2] === region).length;

			document.getElementById(`count-${region}`).textContent =
				`${count} ${count === 1 ? "flaga" : "flag"}`;
		});
}

function startQuiz(region) {
	activeRegion = region;

	const selected =
		region === "world"
			? countries
			: countries.filter(country => country[2] === region);

	deck = shuffle(selected);
	currentIndex = 0;
	correctCount = 0;

	homeScreen.classList.add("hidden");
	quizScreen.classList.remove("hidden");

	document.getElementById("quizRegion").textContent = regionNames[region];

	showCurrentFlag();
}

function showCurrentFlag() {
	locked = false;

	const country = deck[currentIndex];

	if (!country) {
		return showResults();
	}

	flagImage.src = `https://flagcdn.com/w640/${country[1]}.png`;
	flagImage.alt = "Flaga państwa";

	answerInput.value = "";
	answerInput.disabled = false;

	document.getElementById("checkBtn").disabled = false;

	document.getElementById("progressLabel").textContent =
		`Flaga ${currentIndex + 1} z ${deck.length}`;

	document.getElementById("scoreLabel").textContent =
		`Poprawne: ${correctCount}`;

	document.getElementById("progressFill").style.width =
		`${(currentIndex / deck.length) * 100}%`;

	feedback.textContent = "";
	feedback.className = "feedback";

	document.getElementById("flagHint").textContent =
		"Wpisz nazwę państwa.";

	answerInput.focus();
}

function checkAnswer(event) {
	event.preventDefault();

	if (locked) return;

	const country = deck[currentIndex];
	const guess = normalize(answerInput.value);
	const accepted = normalize(country[0]);
	const alias = aliases.get(guess);

	if (
		guess &&
		(guess === accepted || (alias && normalize(alias) === accepted))
	) {
		correctCount++;
		locked = true;

		feedback.textContent = `✓ Świetnie! To ${country[0]}.`;
		feedback.className = "feedback success";

		answerInput.disabled = true;
		document.getElementById("checkBtn").disabled = true;

		document.getElementById("flagHint").textContent =
			"Dobra robota! Ładujemy kolejną flagę…";

		window.setTimeout(() => {
			currentIndex++;
			showCurrentFlag();
		}, 750);
	} else {
		feedback.textContent = "To nie ta nazwa. Spróbuj jeszcze raz!";

		feedback.className = "feedback error";
		answerInput.select();
	}
}

function skipFlag() {
	if (locked) return;

	const country = deck[currentIndex];

	locked = true;

	feedback.textContent = `Poprawna odpowiedź: ${country[0]}.`;

	feedback.className = "feedback";

	answerInput.disabled = true;
	document.getElementById("checkBtn").disabled = true;

	document.getElementById("flagHint").textContent =
		"Zapamiętaj tę flagę — za chwilę następna.";

	window.setTimeout(() => {
		currentIndex++;
		showCurrentFlag();
	}, 1500);
}

function showResults() {
	document.getElementById("progressFill").style.width = "100%";

	const percent = Math.round((correctCount / deck.length) * 100);

	document.querySelector(".quiz-content").innerHTML = `
    <div class="flag-card" style="margin-top:42px">
      <div class="flag-caption">KONIEC ZESTAWU</div>

      <div style="font-size:52px;margin:12px 0">🏆</div>

      <h2 style="margin:0 0 10px;font-size:27px">
        Świetna robota!
      </h2>

      <p style="color:var(--muted);line-height:1.7">
        Poprawnie odgadnięte:
        <strong style="color:var(--mint)">
          ${correctCount} z ${deck.length}
        </strong>
        <br>
        Wynik: ${percent}%
      </p>
    </div>

    <button class="all-world-btn"
      id="againBtn"
      style="justify-content:center;margin-top:18px">
      <strong>Powtórz zestaw ↻</strong>
    </button>

    <button class="back-btn"
      id="resultsBack"
      style="display:block;margin:17px auto">
      ← Wróć do wyboru regionu
    </button>
  `;

	document.getElementById("againBtn").addEventListener("click", () => {
		document.querySelector(".quiz-content").innerHTML = quizContentMarkup;

		startQuiz(activeRegion);
	});

	document.getElementById("resultsBack").addEventListener("click", goHome);
}

const quizContentMarkup = document.querySelector(".quiz-content").innerHTML;

function goHome() {
	quizScreen.classList.add("hidden");
	homeScreen.classList.remove("hidden");

	document.querySelector(".quiz-content").innerHTML = quizContentMarkup;
}

// Obsługa przycisków wyboru kontynentu
document.querySelectorAll("[data-region]").forEach(button => {
	button.addEventListener("click", () => {
		startQuiz(button.dataset.region);
	});
});

// Obsługa formularza odpowiedzi
answerForm.addEventListener("submit", checkAnswer);

// Przycisk pominięcia flagi
document.getElementById("skipBtn").addEventListener("click", skipFlag);

// Powrót do strony głównej
document.getElementById("backBtn").addEventListener("click", goHome);

document.getElementById("homeLink").addEventListener("click", event => {
	event.preventDefault();
	goHome();
});

// Wyświetlenie liczby flag przy kontynentach
updateCounts();
