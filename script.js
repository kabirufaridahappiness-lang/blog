function addPost() {
    const title = document.getElementById("title").Value;
    const content = document.getElementById("content").Value;
    const postList = document.getElementById("postList");

    if (title === "" || content === "") {
        alert("Please fill inall fields");
        return;
    }

    const postDiv = document.createElement("div");
    postDiv.classList.add("post");

    postDiv.innerHTML = `
    <h3>${title}</h3>
    <p>${content}</p>
    `;

    postList.prepend(postDiv);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}