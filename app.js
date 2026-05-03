// Know Your Candidate - App Logic

// Initial Mock Data
const initialData = {
    "Downtown District": [
        {
            id: "c1",
            name: "Eleanor Vance",
            party: "Progressive Alliance",
            image: "images/candidate_female.png",
            workRecord: "• Implemented city-wide recycling program.\n• Secured funding for 3 new public parks.\n• Championed affordable housing initiatives in the downtown area.",
            reviews: [
                { id: "r1", name: "Voter123", rating: 5, text: "Great track record on environment!" },
                { id: "r2", name: "LocalResident", rating: 4, text: "Solid work, but could do more for small businesses." }
            ]
        },
        {
            id: "c2",
            name: "Marcus Thorne",
            party: "Conservative Union",
            image: "images/candidate_male.png",
            workRecord: "• Reduced local property taxes by 2%.\n• Supported small business relief grants during economic downturns.\n• Increased funding for local police departments.",
            reviews: [
                { id: "r3", name: "BusinessOwner", rating: 5, text: "Excellent support for local economy." },
                { id: "r4", name: "CitizenX", rating: 3, text: "Good on taxes, but ignores environmental issues." }
            ]
        }
    ],
    "Uptown District": [
        {
            id: "c3",
            name: "Sarah Jenkins",
            party: "Independent",
            image: "images/candidate_female.png",
            workRecord: "• Led the initiative to revamp public transport routes.\n• Spearheaded the 'Tech in Schools' program.\n• Negotiated better pay for public school teachers.",
            reviews: [
                { id: "r5", name: "TeacherTom", rating: 5, text: "Finally someone who cares about education." }
            ]
        },
        {
            id: "c4",
            name: "David Chen",
            party: "Progressive Alliance",
            image: "images/candidate_male.png",
            workRecord: "• Sponsored the Green Energy Bill for the district.\n• Expanded community health centers.\n• Organized monthly town halls to listen to constituents.",
            reviews: [
                { id: "r6", name: "HealthyLiving", rating: 4, text: "Love the new health center." }
            ]
        }
    ]
};

// Initialize or Load Data from LocalStorage
function loadData() {
    const storedData = localStorage.getItem('kyc_data');
    if (storedData) {
        return JSON.parse(storedData);
    } else {
        localStorage.setItem('kyc_data', JSON.stringify(initialData));
        return initialData;
    }
}

function saveData(data) {
    localStorage.setItem('kyc_data', JSON.stringify(data));
    
    // Note for API Integration:
    // This is where you would use the provided API key to send data to a backend.
    // Example:
    // fetch('https://your-api-endpoint.com/save', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': 'Bearer AIzaSyBLTCvRz1SVEhJshJpq-29sXgO2w3aaw7A' // Using the provided API key
    //     },
    //     body: JSON.stringify(data)
    // });
}

let appData = loadData();
let currentConstituency = Object.keys(appData)[0];

// DOM Elements
const appContainer = document.getElementById('app-container');
const constituencySelect = document.getElementById('constituencySelect');

// Utility to calculate average rating
function getAverageRating(reviews) {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, rev) => acc + rev.rating, 0);
    return (sum / reviews.length).toFixed(1);
}

// Generate Stars HTML
function generateStarsHTML(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<i class="fa-solid fa-star"></i>';
    if (halfStar) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    for (let i = 0; i < emptyStars; i++) html += '<i class="fa-regular fa-star"></i>';
    return html;
}

// Initialize Constituency Selector
function initSelector() {
    constituencySelect.innerHTML = '';
    Object.keys(appData).forEach(constituency => {
        const option = document.createElement('option');
        option.value = constituency;
        option.textContent = constituency;
        if (constituency === currentConstituency) {
            option.selected = true;
        }
        constituencySelect.appendChild(option);
    });

    constituencySelect.addEventListener('change', (e) => {
        currentConstituency = e.target.value;
        renderCandidateList();
    });
}

// Render Candidate List View
function renderCandidateList() {
    appContainer.innerHTML = '';
    
    const candidates = appData[currentConstituency];
    
    const grid = document.createElement('div');
    grid.className = 'candidate-grid';

    candidates.forEach(candidate => {
        const avgRating = getAverageRating(candidate.reviews);
        
        const card = document.createElement('div');
        card.className = 'candidate-card';
        card.innerHTML = `
            <img src="${candidate.image}" alt="${candidate.name}" class="candidate-img">
            <h3 class="candidate-name">${candidate.name}</h3>
            <p class="candidate-party">${candidate.party}</p>
            <div class="rating-display">
                <span class="stars">${generateStarsHTML(avgRating)}</span>
                <span class="rating-value">${avgRating}</span>
                <span class="review-count">(${candidate.reviews.length})</span>
            </div>
            <button class="view-btn" onclick="renderCandidateDetail('${candidate.id}')">View Profile</button>
        `;
        grid.appendChild(card);
    });

    appContainer.appendChild(grid);
}

// Render Candidate Detail View
window.renderCandidateDetail = function(candidateId) {
    const candidate = appData[currentConstituency].find(c => c.id === candidateId);
    if (!candidate) return;

    const avgRating = getAverageRating(candidate.reviews);

    appContainer.innerHTML = `
        <div class="detail-view">
            <button class="back-btn" onclick="renderCandidateList()">
                <i class="fa-solid fa-arrow-left"></i> Back to Candidates
            </button>
            
            <div class="detail-header">
                <img src="${candidate.image}" alt="${candidate.name}" class="detail-img">
                <div class="detail-info">
                    <h2>${candidate.name}</h2>
                    <h3>${candidate.party}</h3>
                    <div class="rating-display">
                        <span class="stars">${generateStarsHTML(avgRating)}</span>
                        <span class="rating-value">${avgRating}</span>
                        <span class="review-count">(${candidate.reviews.length} Reviews)</span>
                    </div>
                </div>
            </div>

            <div class="work-record">
                <h3><i class="fa-solid fa-briefcase"></i> Previous Work Record</h3>
                <p>${candidate.workRecord}</p>
            </div>

            <div class="reviews-section">
                <div class="review-form-container">
                    <h3>Leave a Review</h3>
                    <form id="reviewForm" onsubmit="submitReview(event, '${candidate.id}')">
                        <div class="form-group">
                            <label for="reviewerName">Your Name</label>
                            <input type="text" id="reviewerName" required placeholder="Enter your name">
                        </div>
                        <div class="form-group">
                            <label>Rating</label>
                            <div class="star-input">
                                <input type="radio" id="star5" name="rating" value="5" required />
                                <label for="star5" title="5 stars"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" id="star4" name="rating" value="4" />
                                <label for="star4" title="4 stars"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" id="star3" name="rating" value="3" />
                                <label for="star3" title="3 stars"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" id="star2" name="rating" value="2" />
                                <label for="star2" title="2 stars"><i class="fa-solid fa-star"></i></label>
                                <input type="radio" id="star1" name="rating" value="1" />
                                <label for="star1" title="1 star"><i class="fa-solid fa-star"></i></label>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="reviewText">Review</label>
                            <textarea id="reviewText" rows="4" required placeholder="Write your review here..."></textarea>
                        </div>
                        <button type="submit" class="submit-btn">Submit Review</button>
                    </form>
                </div>

                <div class="reviews-list">
                    <h3>Recent Reviews</h3>
                    <div id="reviewsContainer">
                        ${candidate.reviews.map(review => `
                            <div class="review-card">
                                <div class="review-header">
                                    <span class="reviewer-name">${review.name}</span>
                                    <span class="stars">${generateStarsHTML(review.rating)}</span>
                                </div>
                                <p class="review-text">${review.text}</p>
                            </div>
                        `).join('')}
                        ${candidate.reviews.length === 0 ? '<p class="text-muted">No reviews yet. Be the first to review!</p>' : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
};

// Handle Review Submission
window.submitReview = function(event, candidateId) {
    event.preventDefault();
    
    const name = document.getElementById('reviewerName').value;
    const ratingElement = document.querySelector('input[name="rating"]:checked');
    const text = document.getElementById('reviewText').value;

    if (!name || !ratingElement || !text) {
        alert("Please fill in all fields.");
        return;
    }

    const rating = parseInt(ratingElement.value);

    const newReview = {
        id: 'r' + Date.now(),
        name: name,
        rating: rating,
        text: text
    };

    // Update state
    const candidate = appData[currentConstituency].find(c => c.id === candidateId);
    candidate.reviews.unshift(newReview); // Add to beginning

    // Save state
    saveData(appData);

    // Re-render detail view
    renderCandidateDetail(candidateId);
};

// Start App
initSelector();
renderCandidateList();
