const showPost = () => {
  const url = "https://dummyjson.com/posts";
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayShowPost(data.posts));
};

const displayShowPost = (posts) => {
  // console.log(posts);
  /**
     * for (const element of posts) {
        console.log(element)
    }
     */

  /**
     * for (let i = 0; i < posts.length; i++) {
        console.log(posts[i])
    }
     */

  const postsContainer = document.getElementById("posts-container");
  posts.forEach((post) => {
      const postDiv = document.createElement("div");
      postDiv.classList.add("h-full");
    postDiv.innerHTML = `
        <div class="flex items-center justify-center p-6 font-sans">
          <div
            class="max-w-md w-full bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden transition-transform hover:scale-[1.01]"
          >
            <div class="p-8">
              <div class="flex justify-between items-center mb-6">
                <div class="flex items-center space-x-3">
                  <div
                    class="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold ring-2 ring-indigo-900"
                  >
                    U
                  </div>
                  <div>
                    <p class="text-sm font-semibold text-gray-200">User #${post.userId}</p>
                    <p class="text-xs text-gray-400">Published in Stories</p>
                  </div>
                </div>
                <span
                  class="text-xs font-mono text-gray-500 tracking-widest uppercase"
                  >ID: ${post.id}</span
                >
              </div>

              <h2
                class="text-2xl font-serif font-bold text-white mb-4 leading-tight"
              >
                "${post.title}"
              </h2>

              <p
                class="text-gray-300 leading-relaxed italic border-l-4 border-indigo-500 pl-4 py-1 mb-6"
              >
                "${post.body}"
              </p>

              <div class="flex flex-wrap gap-2 mb-8">
                <span
                  class="px-3 py-1 bg-gray-700 text-indigo-300 text-xs font-semibold rounded-full uppercase tracking-wider transition-colors hover:bg-indigo-900"
                  >#${post.tags[0]}</span
                >
                <span
                  class="px-3 py-1 bg-gray-700 text-indigo-300 text-xs font-semibold rounded-full uppercase tracking-wider transition-colors hover:bg-indigo-900"
                  >#${post.tags[1]}</span
                >
                <span
                  class="px-3 py-1 bg-gray-700 text-indigo-300 text-xs font-semibold rounded-full uppercase tracking-wider transition-colors hover:bg-indigo-900"
                  >#${post.tags[2]}</span
                >
              </div>

              <div
                class="flex items-center justify-between pt-6 border-t border-gray-700"
              >
                <div class="flex space-x-4">
                  <div
                    class="flex items-center text-gray-400 hover:text-green-400 transition-colors cursor-pointer"
                  >
                    <svg
                      class="w-5 h-5 mr-1.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M14 10h4.757c1.27 0 2.303 1.033 2.303 2.303 0 .371-.088.73-.255 1.054l-2.618 5.236a2.303 2.303 0 01-2.059 1.407H7V10h7zm0 0V4a2 2 0 10-4 0v6H4v11h3"
                      ></path>
                    </svg>
                    <span class="text-sm font-medium">${post.reactions.likes}</span>
                  </div>
                  <div
                    class="flex items-center text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <svg
                      class="w-5 h-5 mr-1.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M10 14H5.243c-1.27 0-2.303-1.033-2.303-2.303 0-.371.088-.73.255-1.054l2.618-5.236a2.303 2.303 0 012.059-1.407H17v11h-7zm0 0v6a2 2 0 104 0v-6h3V3h-3"
                      ></path>
                    </svg>
                    <span class="text-sm font-medium">${post.reactions.dislikes}</span>
                  </div>
                </div>

                <div class="flex items-center text-gray-500">
                  <svg
                    class="w-5 h-5 mr-1.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    ></path>
                  </svg>
                  <span class="text-sm font-medium">${post.views} views</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        `;

    postsContainer.appendChild(postDiv);
  });
};
