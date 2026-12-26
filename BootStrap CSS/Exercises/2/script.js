const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#customerSearch');
const customerRows = [...document.querySelectorAll('#customerRows tr')];
const recordCount = document.querySelector('#recordCount');
const emptyTable = document.querySelector('#emptyTable');

function filterCustomers() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const row of customerRows) {
        const searchableText = [...row.cells].map(cell => cell.textContent).join(' ');
        const matches = searchableText.toLowerCase().includes(query);
        row.hidden = !matches;
        if (matches) visibleCount += 1;
    }

    recordCount.textContent = visibleCount === 1 ? '1 record' : visibleCount + ' records';
    emptyTable.hidden = visibleCount !== 0;
}

searchInput.addEventListener('input', filterCustomers);
searchForm.addEventListener('submit', event => {
    event.preventDefault();
    filterCustomers();
});

const slideshow = new bootstrap.Carousel(document.querySelector('#workplaceSlides'), {
    interval: 6000,
    pause: false
});
const slideshowToggle = document.querySelector('#slideshowToggle');
let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updatePlayback() {
    if (playing) {
        slideshow.cycle();
    } else {
        slideshow.pause();
    }
    slideshowToggle.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
}

slideshowToggle.addEventListener('click', () => {
    playing = !playing;
    updatePlayback();
});

updatePlayback();
