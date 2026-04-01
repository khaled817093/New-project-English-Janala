const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLesson(json.data));
};

const loadLessonDetails = (id, clickedBtn) => {
    const allButtons = document.querySelectorAll(".lesson-btn");
    allButtons.forEach(btn => {
        btn.classList.remove("bg-primary", "text-white"); 
        btn.classList.add("btn-outline"); 
    });
    clickedBtn.classList.remove("btn-outline");
    clickedBtn.classList.add("bg-primary", "text-white");

    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            const wordsArray = data.data ? data.data : data;
            displayLevelWord(wordsArray);
        });
};

const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("level-details-container");
    wordContainer.innerHTML = ""; 

    if (!words || words.length === 0) {
        wordContainer.innerHTML = `
            <div class="text-center col-span-full rounded-xl py-10 space-y-6 bg-blue-50">
                <img src="assets/alert-error.png" alt="No Vocabulary" class="mx-auto w-20 h-20">
                <p class="text-xl font-medium text-gray-500">এই Lesson এ এখনো কোনো Vocabulary যুক্ত করা হয়নি।</p>
            </div>
        `;
        return;
    }

    words.forEach((word) => {
        const card = document.createElement("div");
        card.innerHTML = `
            <div class="bg-white rounded-xl shadow-md text-center py-8 px-5 space-y-4 hover:shadow-2xl transition border border-gray-100 h-full flex flex-col justify-between">
                <div>
                    <h2 class="font-bold text-3xl text-sky-500 mb-2">${word.word || "Unknown Word"}</h2>
                    <p class="text-gray-400 italic font-medium">Pronunciation: ${word.pronunciation || 'Not available'}</p>
                    <hr class="w-1/2 m-auto border-sky-100 my-4">
                    <p class="font-bold text-2xl text-gray-800">"${word.meaning || "No meaning found"}"</p>
                </div>
                <div class="flex justify-center gap-6 mt-6">
                    <button class="bg-sky-50 p-4 rounded-full hover:bg-sky-200 transition"><img class="w-6 h-6" src="assets/alert-error.png" alt="play"></button>
                    <button class="bg-sky-50 p-4 rounded-full hover:bg-sky-200 transition"><img class="w-6 h-6" src="assets/fi-sr-volume.png" alt="volume"></button>
                </div>
            </div>
        `;
        wordContainer.appendChild(card);
    });
};

const displayLesson = (lessons) => {
    const levelContainer = document.getElementById("level-conteiner");
    levelContainer.innerHTML = "";
    lessons.forEach(lesson => {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        <button onclick="loadLessonDetails(${lesson.level_no}, this)" 
                class="lesson-btn btn btn-outline btn-primary px-8 py-3 rounded-md text-lg shadow-sm hover:shadow-md transition">
                <i class="fa-solid fa-book-open mr-2"></i> Lesson - ${lesson.level_no} 
        </button>
        `;
        levelContainer.append(btnDiv);
    });
};

loadLessons();