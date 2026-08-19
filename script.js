const postButton = document.getElementById("postButton");
const postText = document.getElementById("postText");
const postContainer = document.getElementById("postContainer");

// Create New Post
postButton.addEventListener("click", () => {
    const text = postText.value.trim();

    if (text === "") {
        alert("Please write something before posting!");
        return;
    }

    const time = new Date().toLocaleString();

    const post = document.createElement("article");
    post.className = "post-card";

    post.innerHTML = `
        <div class="post-header">
            <div class="profile-small">A</div>
            <div>
                <h4>Adheel Ahamed</h4>
                <p>${time}</p>
            </div>
            <button class="more-btn">•••</button>
        </div>

        <p class="post-content">${text}</p>

        <div class="post-info">
            <span class="like-count">0 Likes</span>
            <span class="comment-count">0 Comments</span>
        </div>

        <div class="post-actions">
            <button class="like-btn">♡ Like</button>
            <button class="comment-btn">💬 Comment</button>
            <button>↗ Share</button>
        </div>

        <div class="comments">
            <div class="comment-box">
                <input type="text" placeholder="Write a comment...">
                <button class="send-comment">Send</button>
            </div>

            <div class="comment-list"></div>
        </div>
    `;

    postContainer.prepend(post);

    postText.value = "";

    enablePostFunctions(post);
});

// Enable Like and Comment
function enablePostFunctions(post) {

    const likeBtn = post.querySelector(".like-btn");
    const likeCount = post.querySelector(".like-count");

    let likes = 0;
    let liked = false;

    likeBtn.addEventListener("click", () => {
        if (!liked) {
            likes++;
            liked = true;
            likeBtn.innerHTML = "❤️ Liked";
            likeBtn.classList.add("liked");
        } else {
            likes--;
            liked = false;
            likeBtn.innerHTML = "♡ Like";
            likeBtn.classList.remove("liked");
        }

        likeCount.textContent = `${likes} Likes`;
    });

    const sendBtn = post.querySelector(".send-comment");
    const commentInput = post.querySelector(".comment-box input");
    const commentList = post.querySelector(".comment-list");
    const commentCount = post.querySelector(".comment-count");

    let comments = 0;

    sendBtn.addEventListener("click", () => {

        const text = commentInput.value.trim();

        if (text === "") return;

        const comment = document.createElement("div");
        comment.className = "comment";

        comment.innerHTML = `
            <div class="comment-avatar">A</div>
            <div>
                <strong>Adheel</strong>
                <p>${text}</p>
            </div>
        `;

        commentList.appendChild(comment);

        comments++;
        commentCount.textContent = `${comments} Comments`;

        commentInput.value = "";
    });

}

// Enable existing post
document.querySelectorAll(".post-card").forEach(post => {
    enablePostFunctions(post);
});

// Follow Button
document.querySelectorAll(".suggestion button").forEach(button => {

    button.addEventListener("click", () => {

        if (button.textContent === "Follow") {
            button.textContent = "Following";
            button.style.background = "#4f46e5";
            button.style.color = "#fff";
        } else {
            button.textContent = "Follow";
            button.style.background = "#eef0ff";
            button.style.color = "#4f46e5";
        }

    });

});

// Search Box
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    document.querySelectorAll(".post-card").forEach(post => {

        const text = post.innerText.toLowerCase();

        if (text.includes(value)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }

    });

});